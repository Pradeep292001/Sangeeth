import os
import google.generativeai as genai
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

api_key = os.getenv("GOOGLE_API_KEY")

if not api_key or api_key == "YOUR_API_KEY_HERE":
    print("Error: GOOGLE_API_KEY not found or not set in .env file.")
    print("Please get your API key from https://aistudio.google.com/ and add it to the .env file.")
else:
    try:
        genai.configure(api_key=api_key)
        
        # For Gemini 1.5 Pro (which is the current "Pro" model available via API)
        # You can also use 'gemini-pro' for the 1.0 version
        model = genai.GenerativeModel('gemini-1.5-pro-latest') 

        print("Connecting to Gemini...")
        response = model.generate_content("Hello! Are you connected?")
        
        print("\nResponse from Gemini:")
        print(response.text)
        print("\nSuccess! Your Gemini subscription/API is linked.")
        
    except Exception as e:
        print(f"\nAn error occurred: {e}")
