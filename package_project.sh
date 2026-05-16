#!/bin/bash

# Output zip file name
OUTPUT_FILE="student_management_system.zip"

# Remove existing zip if present
if [ -f "$OUTPUT_FILE" ]; then
    echo "Cleaning up old $OUTPUT_FILE..."
    rm "$OUTPUT_FILE"
fi

echo "Packaging project..."

# Create the zip file
# -r: recursive
# -x: exclude patterns
zip -r "$OUTPUT_FILE" . \
    -x "node_modules/*" \
    -x "dist/*" \
    -x ".git/*" \
    -x ".DS_Store" \
    -x "$OUTPUT_FILE" \
    -x "*.resolved*" \
    -x "*.metadata.json" \
    -x "task.md" \
    -x "implementation_plan.md" \
    -x "user_rule.md" \
    -x ".github/*"

if [ $? -eq 0 ]; then
    echo "✅ Success! Project packaged into: $OUTPUT_FILE"
else
    echo "❌ Error: Packaging failed."
    exit 1
fi
