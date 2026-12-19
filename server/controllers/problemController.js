
const CodingProblem = require("../models/CodingProblem");

// @desc    Get all coding problems
// @route   GET /api/problems
const getAllProblems = async (req, res) => {
  try {
    const problems = await CodingProblem.find().sort({
      createdAt: -1
    });

    res.status(200).json({
      success: true,
      count: problems.length,
      data: problems
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch coding problems",
      error: error.message
    });
  }
};

// @desc    Create a new coding problem
// @route   POST /api/problems
const createProblem = async (req, res) => {
  try {
    const newProblem = await CodingProblem.create(req.body);

    res.status(201).json({
      success: true,
      message: "Coding problem created successfully",
      data: newProblem
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to create coding problem",
      error: error.message
    });
  }
};


// @desc    Get a single coding problem by ID
// @route   GET /api/problems/:id
const getProblemById = async (req, res) => {
  try {
    const problem = await CodingProblem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Coding problem not found"
      });
    }

    res.status(200).json({
      success: true,
      data: problem
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid problem ID"
    });
  }
};


// @desc    Update an existing coding problem
// @route   PUT /api/problems/:id
const updateProblem = async (req, res) => {
  try {
    const updatedProblem = await CodingProblem.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedProblem) {
      return res.status(404).json({
        success: false,
        message: "Coding problem not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Coding problem updated successfully",
      data: updatedProblem
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to update coding problem",
      error: error.message
    });
  }
};


 // @desc    Delete a coding problem
 // @route   DELETE /api/problems/:id
const deleteProblem = async (req, res) => {
  try {
    const deletedProblem = await CodingProblem.findByIdAndDelete(
      req.params.id
    );

    if (!deletedProblem) {
      return res.status(404).json({
        success: false,
        message: "Coding problem not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Coding problem deleted successfully",
      data: deletedProblem
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid problem ID"
    });
  }
};



module.exports = {
  getAllProblems,
  createProblem,
  getProblemById,
  updateProblem,
  deleteProblem
};