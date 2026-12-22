import './App.css'
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton
} from '@clerk/react'

function App() {
  return (
    <>
      <h1>Hello!</h1>

      <header>
        <Show when="signed-out">
          <SignInButton>
            <button>Sign In</button>
            </SignInButton>
             <SignUpButton>
            <button>Sign Up</button>
          </SignUpButton><br/>
          

         
        </Show>

        <Show when="signed-in">
          <UserButton />
        </Show>
      </header>
    </>
  )
}

export default App
