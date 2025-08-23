# HashMap Visualizer

A comprehensive visualization tool for understanding hash table data structures, operations, and collision handling through interactive demonstrations.

## Features

### 1. Hash Table Operations
- **Insert**: Add key-value pairs with collision visualization
- **Search**: Find keys with step-by-step hash calculation
- **Delete**: Remove keys from the hash table
- **Update**: Modify existing key values

### 2. Multiple Hash Functions
- **Simple Hash**: Basic modulo-based hash function
- **DJB2 Hash**: Fast hash function with good distribution
- **SDBM Hash**: Hash function with excellent avalanche properties

### 3. Interactive Visualization
- **Real-time bucket highlighting** during operations
- **Collision indicators** showing multiple items in buckets
- **Step-by-step operation explanations**
- **Visual feedback** for current operations

### 4. Advanced Features
- **Configurable table size** (5-20 buckets)
- **Load factor calculation** and monitoring
- **Collision statistics** and tracking
- **Operation history** with timestamps
- **Random data generation** for testing

## How to Use

### Basic Operations
1. **Set Table Size**: Choose between 5-20 buckets
2. **Select Hash Function**: Pick from three different algorithms
3. **Insert Data**: Enter key-value pairs to add to the table
4. **Search Keys**: Find specific keys in the hash table
5. **Delete Keys**: Remove keys from the table

### Advanced Features
- **Generate Random Data**: Automatically populate with sample data
- **Clear All**: Reset the entire hash table
- **Monitor Statistics**: Watch load factor and collision counts
- **Track Operations**: View recent operation history

## Hash Functions Explained

### Simple Hash
```
hash = sum(character_codes) % table_size
```
- **Pros**: Easy to understand, fast for small strings
- **Cons**: Poor distribution, many collisions
- **Use Case**: Educational purposes, simple implementations

### DJB2 Hash
```
hash = ((hash << 5) + hash) + character_code
```
- **Pros**: Excellent distribution, fast computation
- **Cons**: Slightly more complex
- **Use Case**: Production systems, general-purpose hashing

### SDBM Hash
```
hash = character_code + (hash << 6) + (hash << 16) - hash
```
- **Pros**: Very good avalanche properties, uniform distribution
- **Cons**: More complex, slightly slower
- **Use Case**: When collision resistance is critical

## Technical Details

### Time Complexity
- **Insert**: O(1) average, O(n) worst case (with collisions)
- **Search**: O(1) average, O(n) worst case (with collisions)
- **Delete**: O(1) average, O(n) worst case (with collisions)

### Space Complexity
- **Storage**: O(n) where n is the number of key-value pairs
- **Overhead**: Minimal per bucket

### Collision Handling
- **Chaining**: Multiple items stored in linked lists within buckets
- **Visual Indicators**: Red highlighting and collision counters
- **Statistics**: Real-time collision monitoring

## Educational Benefits

### Visual Learning
- **See hash calculations** in real-time
- **Understand collision patterns** with different hash functions
- **Observe load factor** impact on performance
- **Learn bucket distribution** strategies

### Interactive Experimentation
- **Test different table sizes** and observe effects
- **Compare hash functions** side by side
- **Experiment with collision scenarios**
- **Understand trade-offs** between space and performance

### Real-world Applications
- **Database indexing** and key-value stores
- **Caching systems** and lookup tables
- **Programming language** data structures
- **Network routing** and load balancing

## Implementation Notes

- **Built with React** and styled-components
- **Responsive design** for desktop and mobile
- **Smooth animations** with async/await
- **State management** for complex operations
- **Error handling** for edge cases

## Future Enhancements

- **Additional hash functions** (MD5, SHA variants)
- **Different collision resolution** strategies (linear probing, quadratic probing)
- **Performance metrics** and timing analysis
- **Export functionality** for hash table states
- **Custom hash function** input for advanced users
- **Load factor optimization** suggestions
- **Rehashing visualization** for dynamic resizing
