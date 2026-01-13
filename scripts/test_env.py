# 📄 File: test_env.py
from dotenv import load_dotenv
import os

# Load the environment variables
load_dotenv()

# Check if the PRIVATE_KEY is loaded
private_key = os.getenv("PRIVATE_KEY")

if private_key is None:
    print("❌ PRIVATE_KEY not loaded. Please check your .env file and path.")
else:
    print("✅ PRIVATE_KEY loaded successfully!")
    print("PRIVATE_KEY:", private_key)

