import Question from "../models/Question.js";

export const listByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const q = await Question.find(category ? { category } : {});
    res.json(q);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const getQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const q = await Question.findById(id);
    if (!q) return res.status(404).json({ msg: "Not found" });
    res.json(q);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
