# Heap Visualizer

A comprehensive visualization tool for understanding heap data structures, heap operations, and the heap sort algorithm through interactive demonstrations.

## Features

### 1. Heap Types
- **Max Heap**: Parent node is always greater than or equal to its children
- **Min Heap**: Parent node is always less than or equal to its children

### 2. Core Operations
- **Insert**: Add new elements while maintaining heap property
- **Remove Root**: Extract root element and restore heap structure
- **Build Heap**: Convert an array into a valid heap
- **Heap Sort**: Sort elements using heap sort algorithm

### 3. Interactive Visualization
- **Tree Representation**: Visual tree structure with parent-child relationships
- **Array Representation**: Linear array view with indices
- **Real-time Updates**: See changes as operations are performed
- **Step-by-step Explanations**: Detailed descriptions of each operation

### 4. Advanced Features
- **Random Heap Generation**: Create test heaps with random values
- **Heap Statistics**: Monitor size, height, and completeness
- **Operation History**: Track all insertions and removals
- **Visual Feedback**: Color-coded nodes for different states

## How to Use

### Basic Operations
1. **Select Heap Type**: Choose between Max Heap and Min Heap
2. **Insert Elements**: Enter values and insert them into the heap
3. **Remove Root**: Extract the root element (max/min value)
4. **Build Heap**: Convert current array to valid heap structure

### Advanced Operations
- **Heap Sort**: Sort the entire heap in ascending/descending order
- **Generate Random**: Create random test data
- **Clear Heap**: Reset to empty state
- **Monitor Statistics**: Track heap properties in real-time

## Heap Operations Explained

### Insert Operation
1. **Add to End**: Place new element at the end of the array
2. **Heapify Up**: Compare with parent and swap if necessary
3. **Repeat**: Continue until heap property is satisfied
4. **Complexity**: O(log n) time complexity

### Remove Root Operation
1. **Extract Root**: Remove the root element (max/min value)
2. **Replace with Last**: Move last element to root position
3. **Heapify Down**: Compare with children and swap if necessary
4. **Complexity**: O(log n) time complexity

### Build Heap Operation
1. **Start from Last Non-leaf**: Begin at index ⌊n/2⌋ - 1
2. **Heapify Down**: Apply heapify down to each node
3. **Move Upwards**: Process nodes from bottom to top
4. **Complexity**: O(n) time complexity

### Heap Sort Algorithm
1. **Build Heap**: Convert array to heap structure
2. **Extract Elements**: Remove root elements one by one
3. **Add to Sorted**: Place extracted elements in sorted array
4. **Maintain Heap**: Restore heap property after each extraction
5. **Complexity**: O(n log n) time complexity

## Technical Details

### Heap Properties
- **Complete Binary Tree**: All levels are filled except possibly the last
- **Heap Property**: Parent-child relationships must be maintained
- **Array Representation**: Index-based parent-child calculations
- **Height**: O(log n) where n is the number of elements

### Index Calculations
- **Parent Index**: `Math.floor((index - 1) / 2)`
- **Left Child**: `2 * index + 1`
- **Right Child**: `2 * index + 2`
- **Root**: Always at index 0

### Time Complexities
- **Insert**: O(log n) - height of the tree
- **Delete**: O(log n) - height of the tree
- **Build Heap**: O(n) - amortized analysis
- **Heap Sort**: O(n log n) - n deletions of O(log n) each
- **Peek**: O(1) - root element access

## Educational Benefits

### Visual Learning
- **See tree structure** in real-time
- **Understand parent-child relationships** visually
- **Observe heap property maintenance** during operations
- **Compare tree and array representations**

### Interactive Experimentation
- **Test different heap types** (max vs min)
- **Experiment with various operations** and observe effects
- **Understand heap sort algorithm** step by step
- **Learn heap construction** from random arrays

### Real-world Applications
- **Priority Queues**: Task scheduling and event handling
- **Heap Sort**: Efficient in-place sorting algorithm
- **Graph Algorithms**: Dijkstra's and Prim's algorithms
- **Operating Systems**: Process scheduling and memory management

## Implementation Notes

- **Built with React** and styled-components
- **Real-time visualization** with smooth animations
- **Responsive design** for all screen sizes
- **State management** for complex heap operations
- **Error handling** for edge cases

## Future Enhancements

- **Additional heap types**: Binomial heap, Fibonacci heap
- **Heap operations**: Merge heaps, decrease key
- **Performance metrics**: Operation timing analysis
- **Heap comparison**: Side-by-side different heap types
- **Custom heap construction**: User-defined heap building
- **Heap animation speed**: Adjustable visualization speed
- **Export functionality**: Save heap states and operations
- **Heap validation**: Check if array satisfies heap property
