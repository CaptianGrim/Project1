
# Nova City Dashboard

A complete Smart City Dashboard built with pure HTML, CSS, and modern JavaScript.
Featuring custom GSAP animations, Locomotive Scroll, Three.js 3D visualizations, and Chart.js integration.

## How to Run

Since modern browsers enforce security policies that may block certain features (like loading SVG objects or 3D assets) when opening files directly (`file://`), it is highly recommended to run this project using a local development server.

### Option 1: Using Python (Recommended)
You have Python installed, so this is the easiest method.

1. Open your terminal or command prompt.
2. Navigate to the project folder:
   ```bash
   cd "c:\Users\SBC\Desktop\Project2\nova-city"
   ```
3. Start a simple HTTP server:
   ```bash
   python -m http.server 8000
   ```
4. Open your browser and go to:
   [http://localhost:8000](http://localhost:8000)

### Option 2: VS Code Live Server
If you use Visual Studio Code:
1. Install the **Live Server** extension.
2. Open the `index.html` file.
3. Click "Go Live" in the bottom right corner.

## Project Structure

- **index.html**: Main landing page with 3D city hero.
- **dashboard.html**: Real-time city metrics and map.
- **modules/**: individual pages for Traffic, Waste, Energy, Services, Parking, and Pulse.
- **css/**: Styling split by function (global, landing, dashboard, modules).
- **js/**: Logic split by function (global, landing, dashboard, modules).
