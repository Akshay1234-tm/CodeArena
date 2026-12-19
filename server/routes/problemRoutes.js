
const express = require("express");
const router = express.Router();

const {
  getAllProblems,
  createProblem,
  getProblemById,
  updateProblem,
  deleteProblem
} = require("../controllers/problemController");

// GET all problems
router.get("/", getAllProblems);

// GET a single problem by ID
router.get("/:id", getProblemById);

// UPDATE an existing problem
router.put("/:id", updateProblem);

// DELETE a problem
router.delete("/:id", deleteProblem);

// CREATE a new problem
router.post("/", createProblem);

module.exports = router;
