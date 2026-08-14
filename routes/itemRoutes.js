const express = require("express");

const router = express.Router();

const upload = require("../middlewares/upload");

const {
    createItem,
    getItems,
    getItem,
    getMatches
} = require("../controllers/itemController");


router.post(
    "/",
    upload.single("image"),
    createItem
);

router.get("/", getItems);

router.get("/matches/:id", getMatches);

router.get("/:id", getItem);


module.exports = router;
