# Login App

A React Native application built with Expo that provides user authentication using Firebase. It also includes Python scripts for basic programming exercises.

## Features

- User login and logout with Firebase Authentication
- Home screen displaying user email
- Python scripts for triangle patterns, factorial calculations, number operations, and swapping values

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/Jaffindurai29/Intership-Task.git
   ```

2. Navigate to the project directory:
   ```
   cd login
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Set up Firebase:
   - Create a Firebase project at https://console.firebase.google.com/
   - Enable Authentication with Email/Password provider
   - Copy your Firebase config and update `firebase.ts`

5. Start the app:
   ```
   npm start
   ```

## Usage

### Running the React Native App

- Start the development server: `npm start`
- Run on Android: `npm run android`
- Run on iOS: `npm run ios`
- Run on web: `npm run web`

### Running Python Scripts

- Triangle pattern: `python python-code/triangle.py`
- Factorial of a number: `python python-code/fact.py`
- Factorial for an array of numbers: `python python-code/factarray.py`
- FizzBuzz (1 to 100): `python python-code/number.py`
- Swap two numbers: `python python-code/swap.py`

## Project Structure

- `App.tsx`: Main app component with navigation
- `Home.tsx`: Home screen after login
- `firebase.ts`: Firebase configuration
- `python-code/`: Directory containing Python scripts for algorithms and patterns
  - `triangle.py`: Prints a triangle pattern
  - `fact.py`: Factorial calculation
  - `factarray.py`: Factorial with arrays
  - `number.py`: Number operations
  - `swap.py`: Swapping values

## Scripts

- `start`: Start Expo development server
- `android`: Run on Android emulator/device
- `ios`: Run on iOS simulator/device
- `web`: Run on web browser
- `prebuild`: Prebuild the app
- `lint`: Lint and check formatting
- `format`: Fix linting and format code

## Technologies Used

- React Native
- Expo
- Firebase Authentication
- NativeWind (Tailwind CSS for React Native)
- TypeScript

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.
