const express = require("express");

const Goal = require("../models/Goal");

const router = express.Router();


// CREATE GOAL
router.post("/create", async (req, res) => {

  try {

    const {
      employeeId,
      weightage,
    } = req.body;


    // FIND EXISTING GOALS
    const existingGoals = await Goal.find({ employeeId });


    // MAX 8 GOALS VALIDATION
    if (existingGoals.length >= 8) {

      return res.status(400).json({
        message: "Maximum 8 goals allowed",
      });

    }


    // MINIMUM WEIGHTAGE VALIDATION
    if (weightage < 10) {

      return res.status(400).json({
        message: "Minimum weightage should be 10%",
      });

    }


    // TOTAL WEIGHTAGE VALIDATION
    const totalWeightage =
      existingGoals.reduce(
        (sum, goal) => sum + goal.weightage,
        0
      ) + Number(weightage);


    if (totalWeightage > 100) {

      return res.status(400).json({
        message: "Total weightage cannot exceed 100%",
      });

    }


    // CREATE GOAL
    const goal = new Goal(req.body);

    await goal.save();

    res.status(201).json({
      message: "Goal created successfully",
      goal,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});


// GET ALL GOALS
router.get("/", async (req, res) => {

  try {

    const goals = await Goal.find();

    res.json(goals);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

// GET EMPLOYEE GOALS
router.get("/employee/:employeeId", async (req, res) => {

  try {

    const goals = await Goal.find({
      employeeId: req.params.employeeId,
    });

    res.json(goals);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

// APPROVE GOAL
router.put("/approve/:goalId", async (req, res) => {

  try {

    const updatedGoal = await Goal.findByIdAndUpdate(
      req.params.goalId,
      {
        approved: true,
        locked: true,
      },
      {
        new: true,
      }
    );

    res.json({
      message: "Goal approved successfully",
      updatedGoal,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

// UPDATE CHECK-IN
router.put("/checkin/:goalId", async (req, res) => {

  try {

    const {
      actualAchievement,
      status,
    } = req.body;

    const updatedGoal = await Goal.findByIdAndUpdate(
      req.params.goalId,
      {
        actualAchievement,
        status,
      },
      {
        new: true,
      }
    );

    res.json({
      message: "Check-in updated successfully",
      updatedGoal,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

// UNLOCK GOAL
router.put("/unlock/:goalId", async (req, res) => {

  try {

    const updatedGoal = await Goal.findByIdAndUpdate(
      req.params.goalId,
      {
        approved: false,
        locked: false,
      },
      {
        new: true,
      }
    );

    res.json({
      message: "Goal unlocked successfully",
      updatedGoal,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

module.exports = router;