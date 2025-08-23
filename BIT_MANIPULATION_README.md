# Bit Manipulation Visualizer

A comprehensive visualization tool for understanding bitwise operations, number representations, and advanced bit manipulation techniques through interactive demonstrations.

## Features

### 1. Core Bitwise Operations
- **AND (&)**: Performs bitwise AND operation on each bit position
- **OR (|)**: Performs bitwise OR operation on each bit position
- **XOR (^)**: Performs bitwise XOR operation on each bit position
- **NOT (~)**: Inverts all bits (unary operation)

### 2. Bit Shifting Operations
- **Left Shift (<<)**: Shifts bits to the left by specified amount
- **Right Shift (>>)**: Shifts bits to the right by specified amount

### 3. Advanced Bit Techniques
- **Count Set Bits**: Counts the number of 1s in binary representation
- **Check Power of Two**: Determines if a number is a power of 2

### 4. Interactive Visualization
- **32-bit binary representation** with bit indices
- **Real-time operation display** with step-by-step explanations
- **Decimal and hexadecimal** value display
- **Visual feedback** for different bit states

## How to Use

### Basic Operations
1. **Select Operation**: Choose from the dropdown menu
2. **Enter Numbers**: Input two numbers (or one for unary operations)
3. **Perform Operation**: Click the operation button
4. **View Results**: See the result in binary, decimal, and hex formats

### Advanced Features
- **Generate Random Numbers**: Automatically populate with random test values
- **Clear Results**: Reset the visualization
- **Real-time Updates**: See changes as you modify inputs

## Bitwise Operations Explained

### AND (&)
```
1 & 1 = 1
1 & 0 = 0
0 & 1 = 0
0 & 0 = 0
```
- **Use Case**: Masking, checking if bits are set
- **Example**: `42 & 23` masks specific bits

### OR (|)
```
1 | 1 = 1
1 | 0 = 1
0 | 1 = 1
0 | 0 = 0
```
- **Use Case**: Setting bits, combining flags
- **Example**: `42 | 23` sets specific bits

### XOR (^)
```
1 ^ 1 = 0
1 ^ 0 = 1
0 ^ 1 = 1
0 ^ 0 = 0
```
- **Use Case**: Toggling bits, finding differences
- **Example**: `42 ^ 23` toggles different bits

### NOT (~)
```
~1 = 0
~0 = 1
```
- **Use Case**: Inverting all bits
- **Example**: `~42` inverts all bits in 42

### Left Shift (<<)
```
42 << 1 = 84  (multiply by 2)
42 << 2 = 168 (multiply by 4)
```
- **Use Case**: Fast multiplication by powers of 2
- **Note**: Leftmost bits are lost

### Right Shift (>>)
```
42 >> 1 = 21  (divide by 2)
42 >> 2 = 10  (divide by 4)
```
- **Use Case**: Fast division by powers of 2
- **Note**: Rightmost bits are lost

## Advanced Techniques

### Count Set Bits
- **Algorithm**: Convert to binary and count 1s
- **Use Case**: Population count, bit density analysis
- **Complexity**: O(log n) time

### Check Power of Two
- **Algorithm**: `n > 0 && (n & (n - 1)) === 0`
- **Use Case**: Fast power-of-2 detection
- **Complexity**: O(1) time

## Technical Details

### Number Representation
- **32-bit integers**: Full 32-bit binary display
- **Negative numbers**: Handled using unsigned right shift
- **Bit indexing**: Right-to-left (0 to 31)

### Performance
- **All operations**: O(1) time complexity
- **Memory usage**: Minimal, only stores current state
- **Real-time updates**: Instantaneous operation execution

## Educational Benefits

### Visual Learning
- **See bit patterns** in real-time
- **Understand operation effects** on individual bits
- **Compare different operations** side by side
- **Learn bit indexing** and positioning

### Interactive Experimentation
- **Test various number combinations**
- **Observe bit manipulation patterns**
- **Experiment with different operations**
- **Understand bitwise arithmetic**

### Real-world Applications
- **Low-level programming** and systems programming
- **Embedded systems** and microcontroller programming
- **Algorithm optimization** and bit manipulation tricks
- **Network protocols** and data encoding

## Implementation Notes

- **Built with React** and styled-components
- **32-bit precision** for accurate representation
- **Responsive design** for all screen sizes
- **Real-time calculations** with immediate feedback
- **Error handling** for edge cases

## Future Enhancements

- **Additional operations**: Bit rotation, bit reversal
- **Custom bit patterns**: User-defined bit sequences
- **Performance metrics**: Operation timing analysis
- **Bit manipulation puzzles**: Interactive challenges
- **Assembly code generation**: Show equivalent assembly
- **Floating-point representation**: IEEE 754 visualization
- **Endianness demonstration**: Big vs little endian
- **Bit field visualization**: Structured bit layouts
