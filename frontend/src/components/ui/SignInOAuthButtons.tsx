import { useSignIn } from "@clerk/clerk-react";
import { Button } from "./button";

const SignInOAuthButtons = () => {
	const { signIn, isLoaded } = useSignIn();

	if (!isLoaded) {
		return null;
	}

	const signInWithGoogle = () => {
		signIn.authenticateWithRedirect({
			strategy: "oauth_google",
			redirectUrl: "/sso-callback",
			redirectUrlComplete: "/auth-callback",
		});
	};

	return (
		<Button onClick={signInWithGoogle} variant={"secondary"} className='w-full text-violet-50 border-violet-400/40 bg-violet-500/10 h-11 hover:bg-violet-500/20'>
			 <img
    src="/google.png"
    alt="Google"
    className="w-5 h-5"
  />
			Continue with Google
		</Button>
	);
};
export default SignInOAuthButtons;
