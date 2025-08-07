import userModel from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
// import Razorpay from "razorpay";
import transactionModel from "../models/transactionModel.js";
import Razorpay from 'razorpay';
import dotenv from 'dotenv';
dotenv.config();



export const registerUser = async (req, res) => {
   
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.json({
                success: false,
                message: "Missing details",
            })
        }
        
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt);

        const userData = {
            name,
            email,
            password: hashedPassword,
        }

        const newUser = new userModel(userData);

        const user = await newUser.save();

        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET)
        

        res.json({
            success: true,
            token,
            user: {name: user.name}
        })


    } catch (error) {
        console.log(error);
        res.json({
            success: false,
            message: `${error.message} Error in registration`,
        })
        
    }
}

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({email})

        if (!user) {
            return res.json({
                success: false,
                message: "User not found",
            })
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if(isMatch){
         const token = jwt.sign({id: user._id}, process.env.JWT_SECRET);
         return res.json({
            success: true,
            token,
            user: {name: user.name}})   
        }else{
            return res.json({
                success: false,
                message: "Invalid credentials",
            })
        }
    } catch (error) {
         console.log(error);
        res.json({
            success: false,
            message: `${error.message} Error in Login`,
        })
    }
}

export const userCredits = async (req, res) => {
    try {
        const userId = req.userId;        
        const user = await userModel.findById(userId);
        res.json({
            success: true,
            credits: user.creditBalance,
            user: {name: user.name}
        })
    } catch (error) {
        console.log(error);
        res.json({
            success: false,
            message: `${error.message} Error in fetching user credits`,
        })
    }
}




const razorpayInstance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export const paymentRazorpay = async (req, res) => {
  try {
    const { planId } = req.body;
    const userId = req.userId;

     console.log("userId:", userId, "planId:", planId);

    if (!userId || !planId) {
      return res.json({
        success: false,
        message: "Missing details",
      });
    }

    const user = await userModel.findById(userId);
    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    let credits, plan, amount;

    switch (planId) {
      case 'Basic':
        plan = 'Basic';
        credits = 100;
        amount = 10;
        break;
      case 'Advanced':
        plan = 'Advanced';
        credits = 500;
        amount = 50;
        break;
      case 'Business':
        plan = 'Business';
        credits = 5000;
        amount = 250;
        break;
      default:
        return res.json({
          success: false,
          message: "Invalid plan",
        });
    }

    const transaction = {
      userId: user._id,
      plan,
      amount,
      credits,
      date: Date.now(),
    };

    const newTransaction = await transactionModel.create(transaction);

    const options = {
      amount: amount * 100, // in paise
      currency: process.env.CURRENCY,
      receipt: newTransaction._id.toString(),
    };

    razorpayInstance.orders.create(options, (error, order) => {
      if (error) {
        console.error("Razorpay Order Creation Error:", error);
        return res.json({
          success: false,
          message: "Error in creating order",
        });
      }

      res.json({
        success: true,
        order,
      });
    });

  } catch (error) {
    console.error("Payment Razorpay Error:", error);
    res.json({
      success: false,
      message: `${error.message} - Error in payment`,
    });
  }
};

export const verifyPayment = async (req, res) => {
    try {
        console.log("verifyPayment req.body:", req.body);

        const {razorpay_order_id} = req.body;

        const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id);
        if(orderInfo.status === 'paid'){
            const transaction = await transactionModel.findById(orderInfo.receipt);
            if(transaction.payment){
                return res.json({
                    success: false,
                    message: "Payment already verified",
                })
            }

            const userData = await userModel.findById(transaction.userId);
            
            const creditBalance = userData.creditBalance + transaction.credits;

            await userModel.findByIdAndUpdate(userData._id, {creditBalance})
            console.log(`Updated credit balance for ${userData.name}:`, creditBalance);


            await transactionModel.findByIdAndUpdate(transaction._id, {payment: true});

            res.json({
                success: true,
                message: "Payment verified successfully",
            })
        }else{
            res.json({
                success: false,
                message: "Payment Failed",
            })
        }

    } catch (error) {
        console.log(error);
        res.json({
            success: false,
            message: `${error.message} Error in verifying payment`,
        })
        
    }
}
