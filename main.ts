const fs = require("fs");

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputFileName = fs.readdirSync(inputDirectory)[0];
const inputFilePath = inputDirectory + "/" + inputFileName;
const outputFileName = inputFileName.replace(/\.in$/, ".out");
const outputFilePath = outputDirectory + "/" + outputFileName;

const inputText = fs.readFileSync(inputFilePath, "utf8");
const inputLines = inputText.split("\n");

const outputLines = inputLines.map(function (line) {
  const characters = [...line];
  for (let index = 0; index + 1 < characters.length; index += 2) {
    const firstCharacter = characters[index];
    characters[index] = characters[index + 1];
    characters[index + 1] = firstCharacter;
  }
  return characters.join("");
});

const outputText = outputLines.join("\n");
fs.writeFileSync(outputFilePath, outputText, "utf8");
