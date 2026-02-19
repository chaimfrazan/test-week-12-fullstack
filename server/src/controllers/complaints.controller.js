import { loadCsv, serviceSearch } from "../services/loadCsv.service.js";

export const getLoadCsv = async (req, res, next) => {
  try {
    const data = await loadCsv();
    res.status(200).json({ success: true, data: data });
  } catch (err) {
    next(err);
  }
};

export const searchTerrorits = async (req, res, next) => {
  try {
    const { search, iyear1, iyear2 } = req.body;
    const data = serviceSearch(search, iyear1, iyear2);
    res.status(201).json({ success: true, data: data });
  } catch (err) {
    next(err);
  }
};
