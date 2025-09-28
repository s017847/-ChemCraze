import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Keyboard from "./src/components/Keyboard";
import { CLEAR, ENTER, colors } from "./src/constants";

const numOfTries = 6;

const copyArray = (arr) => {
    return [...arr.map((rows) => [...rows])];
};
const elements = [
    "CaCO3",
    "CaCO3H2O",
    "CaMgCO32",
    "CaCO36H2O",
    "CaMg3CO34",
    "MgCO3",
    "4MgCO3MgOH24H2O",
    "MgCO33H2O",
    "Na2CO3NaHCO32H2O",
    "Na2CO3H2O",
    "NaHCO3",
    "Na2CO310H2O",
    "CaCO3Na2CO32H2O",
    "CaCO3Na2CO35H2O",
    "KHCO3",
    "FeCO3",
    "Cu2OH2CO3",
    "Cu3OH2CO32",
    "ZnCO3H2O",
    "MnCO3",
    "PbCO3",
    "SrCO3",
    "BaCO3",
    "Na2CO32Na2SO4",
    "HC2H3O2",
    "HNO3",
    "HNO2",
    "HClO4",
    "H2CO3",
    "H2SO4",
    "H2SO3",
    "H3PO4",
    "MgO",
    "NaCl",
    "CuSO4",
    "NaOH",
    "SO2",
    "H2O",
    "NH3",
    "KCl",
    "MgCl2",
    "CO2",
    "H2S",
    "CH4",
    "HCl",
    "C3H7NO2",
    "C3H7NO3",
    "C5H10NO2",
    "C5H12NO2",
    "C3H6N6",
    "C5H12NO2S",
    "C6H10N3O2",
    "C10H14N2",
    "C9H15NO",
    "C18H23N2",
    "C15H12ClN2O",
    "C18H23NO2",
    "C21H28NO3",
    "C62H91N17O14",
    "C50H73N13O12",
    "C62H92N17O14"
  ]

export default function App(){

    const [element, setElement] = useState(
        elements[Math.floor(Math.random() * elements.length)]
      );
      

    const isLetter = (char) => /^[a-zA-Z]$/.test(char);
    const isNumber = (char) => /\d/.test(char);
    // helper to detect a letter-block token like "A" or "Na"
const isLetterBlock = (token) => /^[A-Z][a-z]?$/.test(token);

// returns an array of letter blocks, e.g. "CaCO3" -> ["Ca","C","O"]
    const blankBackgroundLetters = () => {
        return element.match(/[A-Z][a-z]?/g) || [];
        };

// returns an array of number overlays where each number (if any) overwrites
// the previous letter block. e.g. "CaCO3" -> ["", "", "3"]
    const blankBackgroundNumbers = () => {
        const setUp = [];
        const regex = /\d+|[A-Z][a-z]?/g;
        const matches = element.match(regex) || [];

        matches.forEach((token) => {  
            if (isLetterBlock(token)) {
      // a letter block → create a blank slot
              setUp.push("");
            } else {
      // a number token → overwrite the previous slot (if any)
            if (setUp.length > 0) {
                setUp[setUp.length - 1] = token;
            }
      // if there is a leading number with no letter before it, we ignore it
        }
    });

  return setUp;
    };

    
    const [letters, setLetters] = useState(blankBackgroundLetters());
    const [gameOver, setGameOver] = useState(false);

    const isRealElement = (key) =>{
        const periodicElements = [
            "H", "He",
            "Li", "Be", "B", "C", "N", "O", "F", "Ne",
            "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar",
            "K", "Ca", "Sc", "Ti", "V", "Cr", "Mn", "Fe", "Co", "Ni", "Cu", "Zn",
            "Ga", "Ge", "As", "Se", "Br", "Kr",
            "Rb", "Sr", "Y", "Zr", "Nb", "Mo", "Tc", "Ru", "Rh", "Pd", "Ag", "Cd",
            "In", "Sn", "Sb", "Te", "I", "Xe",
            "Cs", "Ba",
            "La", "Ce", "Pr", "Nd", "Pm", "Sm", "Eu", "Gd", "Tb", "Dy", "Ho", "Er", "Tm", "Yb", "Lu",
            "Hf", "Ta", "W", "Re", "Os", "Ir", "Pt", "Au", "Hg",
            "Tl", "Pb", "Bi", "Po", "At", "Rn",
            "Fr", "Ra",
            "Ac", "Th", "Pa", "U", "Np", "Pu", "Am", "Cm", "Bk", "Cf", "Es", "Fm", "Md", "No", "Lr",
            "Rf", "Db", "Sg", "Bh", "Hs", "Mt", "Ds", "Rg", "Cn",
            "Nh", "Fl", "Mc", "Lv", "Ts", "Og"
          ];

        if (periodicElements.includes(key)){ return true }
        return false;
    }

    const [rows, setRows] = useState(
        new Array(numOfTries).fill(new Array(letters.length).fill("")));
        
    const [numberRow, setNumberRow] = useState(
        Array.from({ length: numOfTries }, () => blankBackgroundNumbers()));
    const [curRow, setCurRow] = useState(0);
    const [curCol, setCurCol] = useState(0);
    
    const checkGameState = () => {
        if(checkIfWon()){
            Alert.alert("You Won!", "congradulations");
            setGameOver(true);
        } else if(checkIfLost()){
            Alert.alert("You Lost it was "+element, "try again");
            setGameOver(true);
        }
    };

    const checkIfWon = () => {
        const row = rows[curRow];
        return row.every((letter, i) => letter===letters[i]);
    };

    const checkIfLost = () => {
        return curRow===rows.length-1;
    };

    const startNewGame = () => {
        const newElement = elements[Math.floor(Math.random() * elements.length)];   // pick a new element
        const newLetters = blankBackgroundLetters(newElement);
        const newNumbers = blankBackgroundNumbers(newElement);
      
        setElement(newElement);
        setLetters(newLetters);
      
        // reset board
        setRows(
          Array.from({ length: numOfTries }, () =>
            Array(newLetters.length).fill("")
          )
        );
      
        // reset helper arrays
        setNumberRow(
          Array.from({ length: numOfTries }, () => [...newNumbers])
        );
      
        // reset position + game status
        setCurRow(0);
        setCurCol(0);
        setGameOver(false);
      };

    const onKeyPressed = (key) => {

        const updatedRows = copyArray(rows);
        let currentValue = updatedRows[curRow][curCol] ?? "";

        if (key === CLEAR) {
            if (currentValue.length > 0) {
              // remove last character
              updatedRows[curRow][curCol] = currentValue.slice(0, -1);
              setRows(updatedRows);
            } else {
              // move back if empty
              const prevCol = curCol - 1;
              if (prevCol >= 0) {
                updatedRows[curRow][prevCol] = "";
                setRows(updatedRows);
                setCurCol(prevCol);
              }
            }
            return;
          }
        
        if (key===ENTER) {
            if (rows[curRow].every(cell => cell !== "")) {  // only if row is full
                checkGameState(curRow + 1);
                setCurRow(curRow + 1);
                setCurCol(0); // highlight will correctly land on first cell
                return;
            }

            if (curCol < rows[0].length) {
                if (currentValue.length < 2&& isRealElement(currentValue)) {
                  // format: first uppercase, second lowercase
                  setRows(updatedRows);
                  setCurCol(curCol+1);
                }
            
                  // only move to next cell once two characters are filled
                  if (updatedRows[curRow][curCol].length === 2&& isRealElement(currentValue)) {
                    setRows(updatedRows);
                    setCurCol(curCol + 1);
                  }
                }
            
            if (gameOver) {
                startNewGame();
                return;
                }
            

            return;
            }
    
        

        if(curCol<rows[0].length){
            const formattedKey =
        currentValue.length === 0 ? key.toUpperCase() : key.toLowerCase();

        updatedRows[curRow][curCol] = currentValue + formattedKey;
        setRows(updatedRows);
        }

    };

    const isCellActive = (row, col) => {
        return row === curRow && col === curCol;
    };

    const getCellBGColor = (letter, row, col) => {
        // don't color future rows
        if (row > curRow) return colors.black;
    
        // only color completed rows
        if (row < curRow) {
            if (letter === letters[col]) return colors.primary;
            if (letters.includes(letter)) return colors.secondary;
            return colors.darkgrey;
        }
    
        // active row (still typing)
        return colors.black;
    };


    return(
        <SafeAreaView style={styles.container} >
            <StatusBar style = "light" />

            <Text style={styles.title}>CHEM CRAZE</Text>

            <ScrollView style={styles.map}>
                {rows.map((row, i) => (
                    <View key={`row=${i}`} style={styles.row}>

                    {row.map((letter, j) =>(
                    <View key={`cell-${i}-${j}`} style={[styles.cell, 
                        { borderColor: isCellActive(i,j) ? colors.lightgrey : colors.darkgrey, 
                        backgroundColor: getCellBGColor(letter, i,j,)}]}>
                        
                        <Text style={[styles.cellText,isNumber(letter) && styles.numberText]}>
                        {letter ? letter[0].toUpperCase() + 
                        (letter[1] ? letter[1].toLowerCase() : "") : ""}</Text>

                        <View style={styles.overlayCell}>
                        <Text style={[styles.numberText]}>
                        {isNumber(numberRow[i][j]) ? <Text>{numberRow[i][j]}</Text> : null}</Text> 
                        </View>
                    </View>
                ))}

                </View>
                ))}
            </ScrollView>

            <Keyboard onKeyPressed={onKeyPressed}/>
        </SafeAreaView>
    );

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#121214",
        alignItems: "center",
        justifyContent: "center",
    },
    title: {
        color: "#D7DADC",
        fontSize: 32,
        fontWeight: "bold",
        letterSpacing: 7,
    },
    map: {
        alignSelf: 'stretch',
        marginVertical: 20,
        height: 100,
    },
    row: {
        alignSelf: "stretch",
        flexDirection: "row",
        justifyContent: "center", 
    },
    cell: {
        borderWidth: 2,
        borderColor: colors.darkgrey,
        flex: 1,
        maxWidth: 70,
        aspectRatio: 1,
        justifyContent: "center",
        alignItems: "center",
        margin: 3,
    },
    cellText: {
        color: colors.lightgrey,
        fontWeight: "bold", 
        fontSize: 28,
    },
    numberText: {
        color: colors.lightgrey,
        fontWeight: "bold", 
        fontSize: 15,
    },
    overlayCell: {
        position: "absolute",  // sits on top of numberCell
        top: 0,
        left: 0,
        right: 0,   // fill horizontally
        bottom: 0,  // fill vertically
        backgroundColor: "transparent",
        justifyContent: "flex-end", // vertical alignment → bottom
        alignItems: "flex-end",     // horizontal alignment → right
        paddingRight: 2,
        paddingBottom: 2,  
      },
})