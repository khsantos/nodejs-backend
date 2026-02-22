import { writeFile, readFile } from "fs/promises";

const exec = async () => {
  console.log("Executing...");

  const list = ["a", "b", "c"];
  const listTxt = list.join("\n");

  console.log("Creating file...");
  await writeFile("test.txt", listTxt);
  console.log("Done! File created!");
};

const execFile = async () => {
  console.log("Reading file...");
  const fileContent = await readFile("./test.txt", { encoding: "utf-8" });
  console.log("File content:");
  console.log(fileContent);
};

const editFile = async () => {};

exec();
execFile();
