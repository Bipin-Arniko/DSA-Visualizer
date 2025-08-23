# Demo Examples for Recursion & Backtracking Visualizer

## 1. Factorial Recursion Demo

**Input**: 5
**Expected Output**: 120
**Visualization**: 
- Level 0: 5! (recursive call)
- Level 1: 4! (recursive call)
- Level 2: 3! (recursive call)
- Level 3: 2! (recursive call)
- Level 4: 1! (base case, returns 1)
- Backtrack: 2! = 2 × 1 = 2
- Backtrack: 3! = 3 × 2 = 6
- Backtrack: 4! = 4 × 6 = 24
- Backtrack: 5! = 5 × 24 = 120

## 2. Fibonacci Recursion Demo

**Input**: 6
**Expected Output**: 8
**Visualization**:
- F(6) calls F(5) and F(4)
- F(5) calls F(4) and F(3)
- F(4) calls F(3) and F(2)
- F(3) calls F(2) and F(1)
- F(2) calls F(1) and F(0)
- Base cases: F(1) = 1, F(0) = 0
- Backtrack: F(2) = 1 + 0 = 1
- Backtrack: F(3) = 1 + 1 = 2
- Backtrack: F(4) = 2 + 1 = 3
- Backtrack: F(5) = 3 + 2 = 5
- Final: F(6) = 5 + 3 = 8

## 3. Tower of Hanoi Demo

**Input**: 3 disks
**Expected Moves**: 7 moves
**Visualization**:
1. Move disk 1 from Tower 1 to Tower 3
2. Move disk 2 from Tower 1 to Tower 2
3. Move disk 1 from Tower 3 to Tower 2
4. Move disk 3 from Tower 1 to Tower 3
5. Move disk 1 from Tower 2 to Tower 1
6. Move disk 2 from Tower 2 to Tower 3
7. Move disk 1 from Tower 1 to Tower 3

## 4. N-Queens Backtracking Demo

**Input**: 4×4 board
**Expected Output**: Valid queen placement
**Visualization**:
- Try placing queen at (0,0) ✓
- Try placing queen at (2,1) ✓
- Try placing queen at (1,2) ✓
- Try placing queen at (3,3) ✓
- Solution found!

**Alternative Path**:
- Try placing queen at (0,0) ✓
- Try placing queen at (2,1) ✓
- Try placing queen at (1,2) ✗ (conflict)
- Backtrack: Remove queen from (1,2)
- Try placing queen at (3,2) ✓
- Try placing queen at (1,3) ✓
- Solution found!

## 5. Maze Solver Backtracking Demo

**Input**: 5×5 maze
**Visualization**:
- Start at (0,0) 🚀
- Explore right: (0,1) ✓
- Explore right: (0,2) ✗ (wall)
- Backtrack to (0,1)
- Explore down: (1,1) ✓
- Explore right: (1,2) ✓
- Explore down: (2,2) ✓
- Continue until reaching (4,4) 🏁

## 6. Sudoku Solver Backtracking Demo

**Input**: 9×9 Sudoku puzzle
**Visualization**:
- Find empty cell at (0,0)
- Try 1: ✓ (valid)
- Find next empty cell at (0,1)
- Try 1: ✗ (conflict in row)
- Try 2: ✓ (valid)
- Continue until puzzle is solved
- If stuck, backtrack and try different numbers

## Interactive Features

### Animation Speed Control
- **Fast (500ms)**: Quick overview of algorithm
- **Medium (1000ms)**: Standard learning pace
- **Slow (3000ms)**: Detailed step-by-step analysis

### Visual States
- **Current**: Green - Currently being processed
- **Visited**: Blue - Already processed
- **Base Case**: Yellow - Recursion termination
- **Path**: Green - Valid solution path
- **Wall/Conflict**: Red - Invalid or blocked

### Operation Log
- Real-time tracking of algorithm progress
- Timestamp for each operation
- Clear indication of backtracking steps
- Success/failure messages

## Learning Tips

1. **Start Simple**: Begin with factorial (n=3) to understand basic recursion
2. **Visualize Tree**: Observe how recursive calls build the tree structure
3. **Follow Backtracking**: Watch how algorithms undo decisions and try alternatives
4. **Adjust Speed**: Use slow speed for complex algorithms like N-Queens
5. **Reset and Repeat**: Try different inputs to see pattern variations
6. **Focus on States**: Pay attention to color changes indicating algorithm state

## Common Patterns

### Recursion Patterns
- **Linear Recursion**: Factorial, GCD
- **Tree Recursion**: Fibonacci, Merge Sort
- **Tail Recursion**: Can be optimized to iteration

### Backtracking Patterns
- **Constraint Satisfaction**: N-Queens, Sudoku
- **Path Finding**: Maze Solver, Graph Coloring
- **Combinatorial**: Subset Sum, Permutations

## Performance Considerations

- **Factorial**: Linear growth, suitable for large inputs
- **Fibonacci**: Exponential growth, limit to n ≤ 20
- **Tower of Hanoi**: Exponential growth, limit to n ≤ 8
- **N-Queens**: Factorial growth, limit to n ≤ 8
- **Maze Solver**: Exponential growth, limit to n ≤ 10
- **Sudoku**: Exponential growth, may take time for complex puzzles
