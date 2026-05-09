import { Share2, Globe, Layers, Laptop, Network, Server, Cable, Box, Award, Wifi } from 'lucide-react';

export const MODULES = [
    {
        id: 'intro',
        title: 'Network Architecture',
        description: 'Software architecture, Layers, and Protocols.',
        icon: Share2,
        content: `
# UNIT I: Network Architecture & Foundation

## 1. Uses of Computer Networks

Computer networks have transformed modern society by enabling:

### Business Applications
- **Resource Sharing**: Multiple users accessing shared printers, file servers, databases
- **Client-Server Model**: Centralized data management (Banking systems, Cloud storage)
- **Communication**: Email, video conferencing, instant messaging
- **E-Commerce**: Online shopping, digital payments, supply chain management

### Home Applications
- **Internet Access**: Web browsing, streaming (Netflix, YouTube, Spotify)
- **Social Networks**: Facebook, Instagram, Twitter
- **Peer-to-Peer**: File sharing, BitTorrent
- **Smart Home**: IoT devices (Alexa, smart lights, security cameras)

### Mobile Users
- **Wireless Networks**: WiFi, 4G/5G cellular
- **Location-Based Services**: Google Maps, Uber, food delivery
- **Mobile Commerce**: Payment apps (PayPal, Google Pay)

## 2. Network Software Architecture

Real-world networks are complex systems with millions of components. To manage this complexity, networks are organized using **layered architecture**.

### The Layering Principle

**Key Idea**: Break down the problem into manageable pieces. Each layer:
- Provides **services** to the layer above it
- Uses **services** from the layer below it
- Communicates with its **peer layer** on other machines using **protocols**

**Analogy**: Sending a physical letter
1. **Application**: You write the letter content
2. **Presentation**: You format it nicely
3. **Session**: You decide when to send it
4. **Transport**: You put it in an envelope
5. **Network**: You write the destination address
6. **Data Link**: The post office sorts it
7. **Physical**: The delivery truck carries it

### Protocols, Interfaces & Services

#### Protocol
- **Definition**: A set of rules governing communication between peer layers
- **Examples**: HTTP (web), SMTP (email), TCP (reliable transport)
- **What it defines**: Message format, order of messages, actions on transmission/receipt

#### Interface
- **Definition**: The connection point between adjacent layers
- **Purpose**: Defines what operations and services the lower layer offers to the upper layer
- **Example**: Socket API (Application talks to Transport layer)

#### Service
- **Definition**: What a layer does for the layer above it
- **Types**:
  - **Connection-oriented**: Like a phone call (TCP)
  - **Connectionless**: Like sending postcards (UDP)

## 3. Encapsulation & Decapsulation

This is the **most important concept** in networking.

### Encapsulation (Sending Data)

As data moves DOWN the layers, each layer adds its own **header** (and sometimes trailer):

1. **Application Layer**: Creates the message (e.g., HTTP request)
2. **Transport Layer**: Adds **segment** header (source/dest port) → **Segment**
3. **Network Layer**: Adds **packet** header (source/dest IP) → **Packet**
4. **Data Link Layer**: Adds **frame** header + trailer (MAC addresses, CRC) → **Frame**
5. **Physical Layer**: Converts to bits → **Bits**

**Each layer's header contains control information relevant to that layer.**

### Decapsulation (Receiving Data)

As data moves UP the layers, each layer removes its header and processes it:

1. **Physical Layer**: Receives bits, passes to Data Link
2. **Data Link Layer**: Checks frame integrity (CRC), removes header → Packet
3. **Network Layer**: Checks destination IP, removes header → Segment
4. **Transport Layer**: Checks port, removes header → Message
5. **Application Layer**: Processes the message

### PDU (Protocol Data Unit) Names
- **Application/Presentation/Session**: Message
- **Transport**: Segment (TCP) or Datagram (UDP)
- **Network**: Packet
- **Data Link**: Frame
- **Physical**: Bits

## 4. Network Performance Metrics

### Bandwidth
- **Definition**: Maximum data transfer rate of a network path
- **Measured in**: bps (bits per second), Kbps, Mbps, Gbps
- **Analogy**: Width of a highway (more lanes = more cars)

### Throughput
- **Definition**: Actual data transfer rate achieved
- **Always ≤ Bandwidth** (due to overhead, errors, congestion)
- **Example**: 100 Mbps connection might only achieve 80 Mbps throughput

### Latency (Delay)
- **Definition**: Time taken for data to travel from source to destination
- **Components**:
  1. **Propagation Delay**: Time for signal to travel through medium
     - Formula: Distance / Propagation Speed
     - Example: Light in fiber = 2×10⁸ m/s
  2. **Transmission Delay**: Time to push all bits onto the wire
     - Formula: Packet Size / Bandwidth
  3. **Queuing Delay**: Time waiting in router buffers
  4. **Processing Delay**: Time for router to process packet header

**Total Latency = Propagation + Transmission + Queuing + Processing**

### Jitter
- **Definition**: Variation in packet arrival times
- **Problem**: Causes choppy audio/video in VoIP, video calls
- **Solution**: Buffering (store packets temporarily)

### Packet Loss
- **Definition**: Percentage of packets that don't reach destination
- **Causes**: Buffer overflow, transmission errors
- **Effect**: Retransmissions (TCP) or quality degradation (UDP)

## 5. Data Rate vs. Bandwidth

### Bit Rate
- **Definition**: Number of BITS transmitted per second
- **Example**: 1000 bps = 1000 binary digits per second

### Baud Rate (Symbol Rate)
- **Definition**: Number of SIGNAL CHANGES per second
- **Relationship**: Bit Rate = Baud Rate × log₂(L)
  - Where L = number of signal levels
- **Example**: If baud rate = 1000 and L=4 levels → Bit rate = 1000 × 2 = 2000 bps

**Key Insight**: Modern modems use multiple signal levels to send more bits per symbol.
`,
        quiz: [
            {
                question: "What is a Network Protocol?",
                options: ["A hardware device", "A set of rules for communication", "A type of cable", "A computer virus"],
                answer: 1,
                explanation: "Protocols are the agreed-upon rules (like grammar) that allow different devices to understand each other."
            }
        ]
    },
    {
        id: 'physical_layer',
        title: 'Unit II: Physical Layer',
        description: 'Signaling, Media, and Conversion techniques.',
        icon: Wifi,
        content: `
# PHYSICAL LAYER: Signal & Media

The Physical Layer is the foundation of all network communication. It deals with the physical transmission of raw bits over a communication channel.

## 1. Fundamentals of Signals

### Analog vs. Digital Signals
- **Analog Signals**: Continuous waveforms that can take any value within a range. Examples include human voice, temperature, radio waves.
  - Represented as sine waves: A(t) = A × sin(2πft + φ)
  - Can be infinitely precise but susceptible to noise
  
- **Digital Signals**: Discrete values (typically 0 or 1). Used by all modern computers.
  - Binary representation: Only two voltage levels (HIGH/LOW)
  - More resistant to noise and distortion
  - Easier to store, compress, and encrypt

### Periodic vs. Non-Periodic Signals
- **Periodic**: Repeats pattern at regular intervals (sine waves, square waves)
  - **Period (T)**: Time for one complete cycle (seconds)
  - **Frequency (f)**: Number of cycles per second (Hz). f = 1/T
  - **Phase (φ)**: Starting position of the wave (degrees or radians)
  - **Amplitude (A)**: Maximum voltage/strength of the signal
  
- **Non-Periodic**: No repeating pattern (data packets, voice conversation)

## 2. Transmission Impairments

Real-world channels are not perfect. Signals degrade due to:

### Attenuation
- **Definition**: Loss of signal energy as it travels through the medium.
- **Effect**: Signal becomes weaker over distance.
- **Solution**: Use amplifiers (analog) or repeaters (digital).
- **Measured in**: Decibels (dB). dB = 10 log₁₀(P₂/P₁)

### Distortion
- **Definition**: Change in the shape of the signal.
- **Cause**: Different frequency components travel at different speeds.
- **Effect**: Square waves become rounded, bits blur together.

### Noise
- **Thermal Noise**: Random electron movement (unavoidable, exists everywhere).
- **Crosstalk**: Interference from adjacent wires (common in telephone cables).
- **Impulse Noise**: Sudden spikes (lightning, electrical surges).
- **Effect**: Signal corruption, bit errors (1 becomes 0, or vice versa).

## 3. Data Rate & Performance

### Nyquist Bit Rate (Noiseless Channel)
For a noiseless channel with bandwidth B (Hz) and L signal levels:
**BitRate = 2 × B × log₂(L) bps**

Example: For B=3000 Hz and L=4 levels → BitRate = 2 × 3000 × log₂(4) = 12,000 bps

### Shannon Capacity (Noisy Channel)
For a channel with bandwidth B and Signal-to-Noise Ratio (SNR):
**Capacity = B × log₂(1 + SNR) bps**

SNR in dB: SNR_dB = 10 log₁₀(Signal Power / Noise Power)

**Key Insight**: No matter how many signal levels you use, a noisy channel has a maximum capacity limit.

## 4. Transmission Media

### Guided Media (Wired)

#### Twisted Pair Cable
- **Construction**: Two copper wires twisted together to reduce crosstalk.
- **Types**: 
  - **UTP (Unshielded)**: Cat5e (1 Gbps), Cat6 (10 Gbps), Cat7 (10+ Gbps)
  - **STP (Shielded)**: Extra protection against interference
- **Use**: Ethernet, telephone lines
- **Range**: 100 meters for Ethernet

#### Coaxial Cable
- **Construction**: Central copper conductor + insulation + braided shield + outer jacket
- **Bandwidth**: Higher than twisted pair
- **Use**: Cable TV, Cable Internet
- **Less susceptible to noise** than twisted pair

#### Fiber Optic Cable
- **Construction**: Glass/plastic core that transmits light pulses
- **Advantages**: 
  - Extremely high bandwidth (Terabits/sec)
  - Immune to electromagnetic interference
  - Long distance (100+ km without amplification)
  - Secure (can't be tapped easily)
- **Types**:
  - **Single-mode**: One light path, long distance (backbone)
  - **Multi-mode**: Multiple light paths, shorter range (buildings)
- **Use**: Internet backbone, undersea cables

### Unguided Media (Wireless)

#### Radio Waves
- **Frequency**: 3 KHz - 1 GHz
- **Use**: AM/FM radio, WiFi, Bluetooth
- **Propagation**: Omnidirectional (travels in all directions)

#### Microwaves
- **Frequency**: 1 GHz - 300 GHz
- **Use**: Satellite communication, cellular networks (4G/5G)
- **Propagation**: Line-of-sight (requires direct path)

#### Infrared
- **Use**: TV remotes, short-range data transfer
- **Limitation**: Cannot penetrate walls

---

# PHYSICAL LAYER: Line Coding & Modulation

## 5. Digital-to-Digital Conversion (Line Coding)

Line coding converts digital data (bits) into digital signals (voltage levels).

### Unipolar Encoding
- Uses only one voltage level (0V for 0, +V for 1)
- **Problem**: DC component (average voltage ≠ 0), requires more power
- Rarely used today

### Polar Encoding

#### NRZ-L (Non-Return-to-Zero Level)
- **1 = Negative voltage**, **0 = Positive voltage**
- Simple but has synchronization problems with long runs of 0s or 1s

#### NRZ-I (Non-Return-to-Zero Inverted)
- **1 = Transition (voltage flip)**, **0 = No change**
- Better for long runs of 1s, but still problems with 0s

#### Manchester Encoding (IEEE 802.3 Ethernet)
- **0 = High-to-Low transition**, **1 = Low-to-High transition**
- **Always has a transition in the middle of each bit**
- Self-synchronizing (receiver never loses clock)
- **Disadvantage**: Requires double the bandwidth

#### Differential Manchester (Token Ring)
- **0 = Transition at start**, **1 = No transition at start**
- Always has mid-bit transition for clocking
- More robust than Manchester

### Bipolar Encoding (AMI - Alternate Mark Inversion)
- **0 = Zero voltage**, **1 = Alternating +V and -V**
- No DC component, easier to detect errors

## 6. Analog-to-Digital Conversion

### PCM (Pulse Code Modulation)
The standard for digitizing analog signals (used in telephone systems, MP3s).

**Three Steps:**
1. **Sampling (PAM)**: Measure the analog signal at regular intervals
   - **Nyquist Theorem**: Sample rate must be ≥ 2 × highest frequency
   - Telephone: 8000 samples/second (4000 Hz max voice)
   
2. **Quantization**: Round each sample to nearest discrete level
   - More levels = better quality but more bits
   - Standard telephone: 256 levels (8 bits)
   
3. **Encoding**: Convert quantized values to binary
   - 8 bits per sample × 8000 samples/sec = **64,000 bps** (64 Kbps)

**Quantization Error**: The difference between the original and quantized value (sounds like "hiss" in audio).

### Delta Modulation
- Simpler than PCM: Only records if signal went UP or DOWN (1 bit)
- Lower quality but uses less bandwidth

## 7. Digital-to-Analog Modulation

Used to send digital data over analog channels (like radio waves, telephone lines).

### ASK (Amplitude Shift Keying)
- **Varies the amplitude** of the carrier wave
- **1 = High amplitude**, **0 = Low amplitude (or zero)**
- Simple but very susceptible to noise
- Used in fiber optics (light ON/OFF)

### FSK (Frequency Shift Keying)
- **Varies the frequency** of the carrier wave
- **1 = High frequency**, **0 = Low frequency**
- More resistant to noise than ASK
- Used in old telephone modems

### PSK (Phase Shift Keying)
- **Varies the phase** (starting angle) of the carrier wave
- **BPSK**: 2 phases (0° for 0, 180° for 1)
- **QPSK**: 4 phases → 2 bits per symbol (00=0°, 01=90°, 11=180°, 10=270°)
- Used in WiFi, Satellite

### QAM (Quadrature Amplitude Modulation)
- **Combines ASK + PSK** (varies both amplitude AND phase)
- **QAM-16**: 16 combinations → 4 bits per symbol
- **QAM-64**: 64 combinations → 6 bits per symbol
- Most efficient, used in modern cable modems, 4G/5G

## 8. Multiplexing

**Definition**: Combining multiple signals to share a single transmission medium.

### FDM (Frequency Division Multiplexing)
- **Analog technique**: Each signal gets a different frequency band
- Example: Radio stations (FM 98.3, 101.5, etc.)
- Used in: Cable TV, analog telephone

### TDM (Time Division Multiplexing)
- **Digital technique**: Each signal gets a time slot
- Signals take turns using the full bandwidth
- **Synchronous TDM**: Fixed time slots (may waste if no data)
- **Statistical TDM**: Dynamic allocation (more efficient)
- Used in: Digital telephone (T1/E1 lines), GSM

### WDM (Wavelength Division Multiplexing)
- **For fiber optics**: Each signal uses a different light wavelength (color)
- **DWDM (Dense WDM)**: 80+ channels on one fiber
- Used in: Undersea cables, backbone networks

## 9. Switching

### Circuit Switching
- **Dedicated path** established for entire communication
- Example: Old telephone system
- **Advantages**: Guaranteed bandwidth, predictable quality
- **Disadvantages**: Inefficient (wastes resources when idle)

### Packet Switching
- **Data broken into packets**, each routed independently
- Example: Internet (TCP/IP)
- **Advantages**: Efficient resource use, fault-tolerant
- **Disadvantages**: Variable delays, possible congestion
`,
        quiz: [
            {
                question: "Which of the following causes signal energy loss over distance?",
                options: ["Noise", "Attenuation", "Distortion", "Latency"],
                answer: 1,
                explanation: "Attenuation is the loss of signal strength as it travels through a medium."
            },
            {
                question: "Which line coding technique is used in Ethernet for self-synchronization?",
                options: ["NRZ-L", "NRZ-I", "Manchester", "AMI"],
                answer: 2,
                explanation: "Manchester coding ensures a transition in the middle of every bit, providing a clock signal."
            },
            {
                question: "According to Nyquist's theorem, what is the bit rate for a noiseless channel with 3000 Hz bandwidth and 8 signal levels?",
                options: ["6000 bps", "12000 bps", "18000 bps", "24000 bps"],
                answer: 2,
                explanation: "BitRate = 2 × B × log₂(L) = 2 × 3000 × log₂(8) = 2 × 3000 × 3 = 18,000 bps"
            },
            {
                question: "Which transmission medium has the highest bandwidth and is immune to electromagnetic interference?",
                options: ["Twisted Pair", "Coaxial Cable", "Fiber Optic", "Radio Waves"],
                answer: 2,
                explanation: "Fiber optic cables use light pulses, providing extremely high bandwidth and immunity to EMI."
            },
            {
                question: "In PCM, what is the standard bit rate for digitizing telephone voice (8000 samples/sec, 8 bits/sample)?",
                options: ["32 Kbps", "48 Kbps", "64 Kbps", "128 Kbps"],
                answer: 2,
                explanation: "8000 samples/second × 8 bits/sample = 64,000 bps = 64 Kbps"
            },
            {
                question: "Which modulation technique combines both amplitude and phase variations?",
                options: ["ASK", "FSK", "PSK", "QAM"],
                answer: 3,
                explanation: "QAM (Quadrature Amplitude Modulation) varies both amplitude and phase to achieve higher data rates."
            },
            {
                question: "What type of multiplexing is used when each signal gets a different frequency band?",
                options: ["TDM", "FDM", "WDM", "CDM"],
                answer: 1,
                explanation: "FDM (Frequency Division Multiplexing) assigns each signal a unique frequency band, like radio stations."
            },
            {
                question: "Which type of noise is caused by random electron movement and exists everywhere?",
                options: ["Thermal Noise", "Crosstalk", "Impulse Noise", "White Noise"],
                answer: 0,
                explanation: "Thermal noise is caused by random electron movement and is unavoidable in any electronic system."
            }
        ]
    },
    {
        id: 'binary',
        title: 'Binary & Data',
        description: 'Bits, Bytes, and Machine Language.',
        icon: Laptop,
        content: `
# Binary & Data Representation
At the lowest level (Physical Layer), all network data is just electricity (On/Off) or light (Pulse/No Pulse). We represent this as **Binary**: 0s and 1s.

### Key Concepts
- **Bit**: A single 0 or 1.
- **Byte**: A group of **8 bits**. (e.g., \`10110011\`).
- **bps**: Network speed is measured in **bits per second**.

### Why it matters?
Everything you see (Images, Text, IP Addresses) is converted to binary before interacting with the network cable.
- **IP Addresses** (e.g., 192.168.1.1) are actually 32-bit binary numbers.
`,
        quiz: [
            {
                question: "How many bits are in one Byte?",
                options: ["4", "8", "16", "32"],
                answer: 1,
                explanation: "A Byte consists of 8 bits. It can represent values from 0 to 255."
            }
        ]
    },
    {
        id: 'logic',
        title: 'Digital Logic',
        description: 'Logic Gates and Decision Making.',
        icon: Cable,
        content: `
# Digital Logic
How do routers and computers make decisions? They use **Logic Gates** inside their processors.

### Common Gates
- **AND**: Output is 1 only if **BOTH** inputs are 1.
- **OR**: Output is 1 if **EITHER** input is 1.
- **NOT**: Flips the input (0 becomes 1, 1 becomes 0).
`,
        quiz: [
            {
                question: "Which logic gate requires BOTH inputs to be 1 to output a 1?",
                options: ["OR", "NOT", "AND", "XOR"],
                answer: 2,
                explanation: "The AND gate is strict; it only outputs 'True' (1) if all its inputs are 'True' (1)."
            }
        ]
    },
    {
        id: 'hardware',
        title: 'Network Hardware',
        description: 'Hubs, Switches, and Routers.',
        icon: Server,
        content: `
# Network Hardware
Different devices play different roles in moving data:

### HUB (The "Dumb" Device)
- **Function**: Broadcasts data to *all* connected ports.
- **Problem**: High traffic collisions and poor security (everyone sees everything).
- **Layer**: Physical Layer (1).

### SWITCH (The "Smart" Device)
- **Function**: Uses MAC addresses to send data *only* to the intended recipient.
- **Benefit**: Faster and more secure than a hub.
- **Layer**: Data Link Layer (2).

### ROUTER (The Gateway)
- **Function**: Connects *different* networks (like your home LAN to the Internet).
- **Logic**: Uses IP Addresses to find the best path.
- **Layer**: Network Layer (3).
`,
        quiz: [
            {
                question: "Which device operates at Layer 3 (Network)?",
                options: ["Hub", "Switch", "Router", "Cable"],
                answer: 2,
                explanation: "Routers operate at Layer 3 because they route packets between networks using logical (IP) addresses."
            },
            {
                question: "Why is a Hub considered less secure?",
                options: ["It has no password", "It sends data to everyone", "It is made of plastic", "It is wireless"],
                answer: 1,
                explanation: "Hubs broadcast every packet to every connected port. A malicious user on the network can easily 'sniff' traffic."
            }
        ]
    },
    {
        id: 'topologies',
        title: 'Network Topologies',
        description: 'Star, Bus, Ring, and Mesh.',
        icon: Network,
        content: `
# Network Topologies

**Network Topology** defines how devices (nodes) are arranged and how they communicate with each other. There are two types:

- **Physical Topology**: Actual physical layout of cables and devices
- **Logical Topology**: How data flows through the network

## 1. Star Topology

### Structure
- All devices connect to a **central hub or switch**
- Each device has its own dedicated cable to the center
- Most common topology in modern LANs

### Advantages
✓ **Easy to install and manage**
✓ **Easy to troubleshoot**: If one cable fails, only that device is affected
✓ **Easy to add/remove devices** without disrupting the network
✓ **High performance**: Each device gets dedicated bandwidth

### Disadvantages
✗ **Single point of failure**: If the central hub/switch fails, entire network goes down
✗ **More cabling required** than bus topology
✗ **Cost**: Central device can be expensive

### Use Cases
- Office networks
- Home WiFi (router as central device)
- Ethernet LANs

## 2. Bus Topology

### Structure
- All devices connect to a **single central cable (backbone)**
- Signals travel in both directions
- **Terminators** at both ends prevent signal reflection

### Advantages
✓ **Less cabling** than star topology
✓ **Cheap and easy** to implement for small networks
✓ **Easy to extend** (just add to the backbone)

### Disadvantages
✗ **Entire network failure** if backbone cable breaks
✗ **Difficult to troubleshoot** issues
✗ **Performance degrades** with more devices (collisions)
✗ **Limited cable length** (signal attenuation)

### Use Cases
- Small networks (obsolete now)
- Early Ethernet (10BASE2, 10BASE5)

## 3. Ring Topology

### Structure
- Each device connects to exactly **two other devices**, forming a circle
- Data travels in **one direction** (unidirectional)
- **Token passing** often used to control access

### Advantages
✓ **No collisions** (token-based access)
✓ **Equal access** for all devices
✓ **Predictable performance**

### Disadvantages
✗ **Single device/cable failure** breaks the entire network
✗ **Difficult to add/remove devices**
✗ **Troubleshooting is complex**

### Dual-Ring (Redundant Ring)
- Two rings in opposite directions
- If one fails, data uses the other ring
- Used in **FDDI** (Fiber Distributed Data Interface)

### Use Cases
- Token Ring networks (IBM, mostly obsolete)
- FDDI (backbone networks)
- SONET/SDH (telecom)

## 4. Mesh Topology

### Structure
- Each device connects to **multiple (or all) other devices**
- **Full Mesh**: Every device connects to every other device
- **Partial Mesh**: Some devices have multiple connections, others don't

### Advantages
✓ **Extremely reliable**: Multiple paths, no single point of failure
✓ **High fault tolerance**: If one link fails, data takes another route
✓ **High performance**: No traffic bottlenecks

### Disadvantages
✗ **Very expensive**: Lots of cabling and network interfaces
✗ **Complex installation and maintenance**
✗ **Difficult to troubleshoot**

### Number of Connections (Full Mesh)
For N devices: **Connections = N × (N-1) / 2**
- Example: 10 devices need **45 cables**!

### Use Cases
- Internet backbone (partial mesh)
- Critical systems (military, aviation)
- Wireless mesh networks (WiFi extenders)

## 5. Hybrid Topology

### Structure
- **Combination of two or more** topologies
- **Star-Bus**: Multiple star networks connected via a bus backbone
- **Star-Ring**: Token Ring MAUs arranged in a star

### Advantages
✓ **Flexible and scalable**
✓ **Combines benefits** of multiple topologies
✓ **Fault isolation** is easier

### Disadvantages
✗ **Complex design**
✗ **Expensive**

### Use Cases
- Large enterprise networks
- University campuses

## 6. Tree Topology (Hierarchical)

### Structure
- **Hybrid of star and bus**
- Root node with branches to star networks
- Resembles an organizational chart

### Advantages
✓ **Scalable**: Easy to add new branches
✓ **Centralized management**
✓ **Easy troubleshooting** within branches

### Disadvantages
✗ **If backbone fails**, entire branch goes down
✗ **More cabling** than bus

### Use Cases
- Corporate networks (departments as branches)
- Cable TV networks

## Topology Comparison Table

| Topology | Cost | Reliability | Scalability | Difficulty |
|---|---|---|---|---|
| **Star** | Medium | Good | Excellent | Easy |
| **Bus** | Low | Poor | Limited | Easy |
| **Ring** | Medium | Fair | Difficult | Medium |
| **Mesh** | Very High | Excellent | Excellent | Complex |
| **Hybrid** | High | Good | Excellent | Complex |
`,
        quiz: [
            {
                question: "In a Star topology, what happens if one PC's cable breaks?",
                options: ["The whole network fails", "Only that PC loses connection", "The server crashes", "The switch explodes"],
                answer: 1,
                explanation: "Star topology is robust; a failure in one cable only isolates the device connected to that specific cable."
            }
        ]
    },
    {
        id: 'types',
        title: 'Network Types',
        description: 'LAN vs MAN vs WAN.',
        icon: Box,
        content: `
# Network Types & Categories

## 1. Classification by Scale (Geographic Coverage)

### PAN (Personal Area Network)
- **Scale**: Within a person's reach (0-10 meters)
- **Technology**: Bluetooth, USB, NFC
- **Examples**: 
  - Connecting phone to wireless earbuds
  - Smartwatch to smartphone
  - Keyboard/mouse to laptop
- **Speed**: 1-3 Mbps (Bluetooth)

###LAN (Local Area Network)
- **Scale**: A room, building, or campus (up to a few kilometers)
- **Technology**: Ethernet (wired), WiFi (wireless)
- **Speed**: Very high (100 Mbps - 10 Gbps)
- **Latency**: Very low (<1 ms)
- **Ownership**: Private (owned by organization/home)
- **Examples**:
  - Home WiFi network
  - Office network
  - School computer lab
- **Typical Topology**: Star (via switch/router)

### MAN (Metropolitan Area Network)
- **Scale**: A city or large campus (up to 50 km)
- **Technology**: Fiber optic, cable TV infrastructure
- **Speed**: High (100 Mbps - 1 Gbps)
- **Ownership**: Public or private
- **Examples**:
  - City-wide WiFi
  - Cable TV network
  - University campus connecting multiple buildings
  - 4G/5G cellular network in a city

### WAN (Wide Area Network)
- **Scale**: Spans countries, continents, or the entire world
- **Technology**: Fiber optic cables, satellite, microwave links
- **Speed**: Variable (depends on many factors)
- **Latency**: Higher (due to long distances)
- **Ownership**: Usually owned by telecom providers (leased by organizations)
- **Examples**:
  - **The Internet** (largest WAN)
  - Corporate network connecting offices worldwide
  - Bank ATM network
- **Typical Components**: Routers, leased lines, VPNs

## Network Scale Comparison

| Type | Range | Ownership | Speed | Latency | Example |
|---|---|---|---|---|---|
| **PAN** | 0-10 m | Personal | Low | Very Low | Bluetooth |
| **LAN** | 10 m - 1 km | Private | Very High | Very Low | Home WiFi |
| **MAN** | 1 km - 50 km | Public/Private | High | Low | City WiFi |
| **WAN** | 50 km - Global | Leased | Variable | High | Internet |

## 2. Transmission Modes (Direction of Data Flow)

### Simplex
- **Definition**: One-way communication (unidirectional)
- **Sender**: Always sends
- **Receiver**: Always receives (cannot reply)
- **Examples**:
  - **Keyboard → Computer**: Keyboard only sends, never receives
  - **TV/Radio broadcast**: Station transmits, you only receive
  - **Pager**: Only receives messages
- **Diagram**: A ──────→ B

### Half-Duplex
- **Definition**: Two-way communication, but **not at the same time**
- **Rule**: When A sends, B listens. When B sends, A listens.
- **Examples**:
  - **Walkie-Talkie**: Press button to talk, release to listen
  - **Old Ethernet (CSMA/CD)**: Collision detection needed
  - **CB Radio**
- **Diagram**: A ⇄ B (but not simultaneously)
- **Advantage**: Uses only one channel
- **Disadvantage**: Turn-taking reduces efficiency

### Full-Duplex
- **Definition**: Two-way communication **at the same time** (bidirectional)
- **Rule**: Both A and B can send/receive simultaneously
- **Examples**:
  - **Telephone call**: Both people can talk at once (though awkward!)
  - **Modern Ethernet (switches)**: Uses separate transmit/receive wires
  - **Fiber optic**: Can use different wavelengths
- **Diagram**: A ⇄ B (simultaneously)
- **Requirement**: Needs TWO separate channels (or frequency bands)
- **Advantage**: Maximum efficiency

## Transmission Mode Comparison

| Mode | Direction | Simultaneous? | Example Device |
|---|---|---|---|
| **Simplex** | One-way | N/A | Keyboard, Radio |
| **Half-Duplex** | Both ways | No (turn-taking) | Walkie-talkie |
| **Full-Duplex** | Both ways | Yes | Telephone, Modern Ethernet |

## 3. Classification by Transmission Technology

### Broadcast Networks
- **Definition**: All devices share a single communication channel
- **Rule**: When one device sends, ALL devices receive
- **Access Control**: Needed to prevent collisions (CSMA/CD, Token)
- **Examples**:
  - WiFi (wireless LAN)
  - Old Ethernet (bus topology)
  - Radio, TV
- **Problem**: Privacy concerns (everyone sees everything)

### Point-to-Point Networks
- **Definition**: Dedicated connection between two devices
- **Route**: Packets may travel through intermediate routers
- **Examples**:
  - Telephone line (dial-up)
  - Dedicated leased line
  - Modern switched Ethernet (each cable is point-to-point)
- **Advantage**: Privacy, dedicated bandwidth

## 4. Classification by Functional Relationship

### Peer-to-Peer (P2P)
- **Definition**: All devices are **equal** (no dedicated server)
- **Function**: Each device can act as both client and server
- **Examples**:
  - File sharing (BitTorrent)
  - Home network (shared folders)
  - Blockchain networks
- **Advantages**: 
  - No single point of failure
  - Lower cost (no server needed)
- **Disadvantages**:
  - Difficult to manage
  - Security concerns

### Client-Server
- **Definition**: **Centralized** model with dedicated server(s)
- **Server**: Provides services (files, email, database)
- **Client**: Requests services
- **Examples**:
  - Web browsing (browser = client, web server = server)
  - Email (Outlook = client, Gmail server = server)
  - Online banking
- **Advantages**:
  - Centralized control and security
  - Better performance (powerful server)
  - Easy backup
- **Disadvantages**:
  - Server failure = entire system down
  - Higher cost

## Summary: Network Classification

Networks can be classified by:
1. **Scale**: PAN < LAN < MAN < WAN
2. **Transmission Mode**: Simplex, Half-Duplex, Full-Duplex
3. **Technology**: Broadcast vs Point-to-Point
4. **Relationship**: Peer-to-Peer vs Client-Server
`,
        quiz: [
            {
                question: "Which network type is essentially 'The Internet'?",
                options: ["LAN", "MAN", "WAN", "PAN"],
                answer: 2,
                explanation: "The Internet is the largest example of a Wide Area Network (WAN), connecting smaller networks globally."
            }
        ]
    },
    {
        id: 'internet',
        title: 'The Internet',
        description: 'URL, DNS, IP, and Packets.',
        icon: Globe,
        content: `
# Internet Basics
The Internet is a global system of interconnected computer networks.

### Key Concepts
- **Browser (Client)**: Requesting software (Chrome, Edge).
- **Server**: Powerful computer hosting the website.
- **URL**: Human-readable address (google.com).
- **IP Address**: Machine-readable address (142.250.x.x).
- **DNS**: The "Phonebook" that turns URL -> IP.
- **Packets**: Data broken into small chunks for travel.

### The Flow
1. You type **google.com**.
2. **DNS** looks up the IP.
3. Your browser sends a **TCP** request to that IP.
4. The server sends back **HTML** packets.
`,
        quiz: [
            {
                question: "What converts a URL like 'google.com' into an IP address?",
                options: ["HTTP", "HTML", "DNS", "USB"],
                answer: 2,
                explanation: "DNS (Domain Name System) resolves human-readable domain names into machine-readable IP addresses."
            }
        ]
    },
    {
        id: 'models',
        title: 'Network Models',
        description: 'OSI Model and TCP/IP Suite.',
        icon: Layers,
        content: `
# Network Reference Models

Two primary models define how network protocols are organized: **OSI (theoretical)** and **TCP/IP (practical)**.

## 1. The OSI Model (Open Systems Interconnection)

**Created by**: ISO (International Organization for Standardization) in 1984
**Purpose**: A theoretical framework to understand network communication

### 7 Layers of OSI (Bottom to Top)

#### Layer 1: Physical Layer
- **Function**: Transmits raw bits over a physical medium
- **Deals with**: Cables, connectors, voltage levels, bit rates
- **Examples**: Ethernet cables, fiber optics, hubs, repeaters
- **PDU**: Bits
- **Real-world example**: The actual wire, radio waves

#### Layer 2: Data Link Layer
- **Function**: Reliable data transfer between adjacent nodes
- **Responsibilities**:
  - **Framing**: Packaging bits into frames
  - **MAC Addressing**: Physical addressing (48-bit addresses)
  - **Error Detection**: CRC (Cyclic Redundancy Check)
  - **Flow Control**: Prevent sender from overwhelming receiver
- **Examples**: Ethernet, WiFi (802.11), Switches, Bridges
- **PDU**: Frame
- **Sub-layers**: LLC (Logical Link Control), MAC (Media Access Control)

#### Layer 3: Network Layer
- **Function**: Routing packets across multiple networks
- **Responsibilities**:
  - **Logical Addressing**: IP addresses (IPv4, IPv6)
  - **Routing**: Finding the best path from source to destination
  - **Packet Forwarding**: Moving packets between routers
- **Examples**: IP, ICMP (ping), Routers
- **PDU**: Packet
- **Key concept**: This layer makes the Internet possible!

#### Layer 4: Transport Layer
- **Function**: End-to-end reliable data delivery
- **Responsibilities**:
  - **Segmentation**: Breaking data into smaller chunks
  - **Port Addressing**: Identifying applications (0-65535)
  - **Error Recovery**: Retransmit lost segments
  - **Flow Control**: Sliding window
- **Examples**: 
  - **TCP** (Transmission Control Protocol): Reliable, connection-oriented
  - **UDP** (User Datagram Protocol): Fast, connectionless
- **PDU**: Segment (TCP) or Datagram (UDP)

#### Layer 5: Session Layer
- **Function**: Establishes, manages, and terminates sessions
- **Responsibilities**:
  - **Session establishment**: Authentication, authorization
  - **Synchronization**: Checkpoints for long transfers
  - **Dialog control**: Who can transmit when
- **Examples**: NetBIOS, RPC (Remote Procedure Call)
- **Real-world example**: Login session to a website

#### Layer 6: Presentation Layer
- **Function**: Data formatting, encryption, compression
- **Responsibilities**:
  - **Translation**: Converting between different data formats
  - **Encryption/Decryption**: SSL/TLS encryption
  - **Compression**: Reducing data size
- **Examples**: JPEG, GIF, SSL/TLS, ASCII, EBCDIC
- **Real-world example**: Converting a Word document to PDF

#### Layer 7: Application Layer
- **Function**: Provides network services directly to end-users
- **Responsibilities**:
  - Interface between user applications and network
  - Provides protocols for common tasks
- **Examples**: 
  - **HTTP/HTTPS**: Web browsing
  - **SMTP**: Email sending
  - **FTP**: File transfer
  - **DNS**: Domain name resolution
  - **DHCP**: IP address assignment
- **PDU**: Message
- **This is what YOU interact with!**

---

## 2. TCP/IP Model (Internet Protocol Suite)

**Created by**: US Department of Defense (ARPANET project, 1970s)
**Purpose**: Practical model that powers the actual Internet

### 4 Layers of TCP/IP (Bottom to Top)

#### Layer 1: Network Access Layer (Link Layer)
- **Combines**: OSI Physical + Data Link
- **Function**: How data gets onto the physical network
- **Examples**: Ethernet, WiFi, PPP
- **Protocols**: ARP (Address Resolution Protocol - maps IP to MAC)

#### Layer 2: Internet Layer
- **Equivalent to**: OSI Network Layer
- **Function**: Routing packets across different networks
- **Key Protocols**:
  - **IP** (Internet Protocol): Addressing and routing
  - **ICMP** (Internet Control Message Protocol): Error reporting, ping
  - **IGMP** (Internet Group Management Protocol): Multicast

#### Layer 3: Transport Layer
- **Equivalent to**: OSI Transport Layer
- **Function**: End-to-end communication
- **Key Protocols**:
  - **TCP**: Reliable, connection-oriented (3-way handshake)
    - Used for: Web, Email, File Transfer
  - **UDP**: Unreliable, connectionless
    - Used for: Streaming, DNS, VoIP

#### Layer 4: Application Layer
- **Combines**: OSI Application + Presentation + Session
- **Function**: High-level protocols for user applications
- **Key Protocols**:
  - **HTTP/HTTPS**: Web pages
  - **FTP/SFTP**: File transfer
  - **SMTP/POP3/IMAP**: Email
  - **DNS**: Name resolution
  - **SSH**: Secure remote login
  - **Telnet**: Remote login (insecure)

---

## 3. OSI vs TCP/IP: The Ultimate Comparison

| Feature | OSI Model | TCP/IP Model |
|---|---|---|
| **Development** | ISO (1984) - Standard body | DoD (1970s) - Practical implementation |
| **Purpose** | Theoretical framework | Powers the actual Internet |
| **Number of Layers** | 7 Layers | 4 Layers (sometimes 5) |
| **Approach** | Strict separation of services | Combines some layers for simplicity |
| **Session Layer** | Dedicated layer | Merged into Application |
| **Presentation Layer** | Dedicated layer | Merged into Application |
| **Physical Layer** | Separate layer | Merged with Data Link |
| **Protocols** | Model came first, protocols later | Protocols came first, model later |
| **Real-World Usage** | Educational/Troubleshooting | The standard for networking |
| **Reliability** | Not built into Network layer | Built into Transport (TCP) |
| **Connectionless** | Not emphasized | UDP is a core protocol |

### Which One to Use?

- **OSI**: Use for **understanding** and **troubleshooting** (e.g., "It's a Layer 2 issue")
- **TCP/IP**: Use for **actual implementation** and **real-world networking**

---

## 4. How Data Flows Through Layers

### Sending Data (Encapsulation)

1. **Application** creates data (HTTP request)
2. **Transport** adds TCP header (source/dest port) → **Segment**
3. **Network/Internet** adds IP header (source/dest IP) → **Packet**
4. **Data Link** adds Ethernet header + trailer (MAC, CRC) → **Frame**
5. **Physical** converts to electrical signals → **Bits**

### Receiving Data (Decapsulation)

1. **Physical** receives bits
2. **Data Link** checks CRC, removes Ethernet header → Packet
3. **Network/Internet** checks IP, removes IP header → Segment
4. **Transport** checks port, removes TCP header → Data
5. **Application** receives HTTP response

---

## 5. Addressing at Each Layer

| Layer | OSI | TCP/IP | Address Type | Example |
|---|---|---|---|---|
| **7-5** | Application/Presentation/Session | Application | User-friendly names | google.com |
| **4** | Transport | Transport | Port number | 80 (HTTP), 443 (HTTPS) |
| **3** | Network | Internet | IP Address | 192.168.1.1 |
| **2** | Data Link | Link | MAC Address | AA:BB:CC:DD:EE:FF |
| **1** | Physical | Physical | Voltage/Light | - |

---

## Key Takeaways

1. **OSI has 7 layers**, TCP/IP has 4
2. **TCP/IP is what the Internet actually uses**
3. OSI is great for **teaching and troubleshooting**
4. **Encapsulation**: Each layer adds a header as data goes down
5. **PDU names**: Message → Segment → Packet → Frame → Bits
6. **"Please Do Not Throw Sausage Pizza Away"** = OSI layers mnemonic
`,
        quiz: [
            {
                question: "Which layer is closest to the user (software)?",
                options: ["Physical", "Network", "Application", "Session"],
                answer: 2,
                explanation: "The Application Layer (Layer 7) interacts directly with user software like web browsers and email clients."
            }
        ]
    },
    {
        id: 'final-exam',
        title: 'Final Certification',
        description: 'Comprehensive exam covering all modules.',
        icon: Award,
        content: `
# Final Certification
You have completed all learning modules. 

### Exam Details
- **Questions**: 15 randomly selected questions.
- **Passing Score**: 70% or higher.
- **Content**: Covers Architecture, Hardware, Topologies, Types, Internet, and Models.

Good luck!
`,
        quiz: [] // Handled by FinalExam component
    }
];
