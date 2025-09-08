# GitHub Mutual Follow Check

A powerful OOMOL workflow block that helps you identify non-mutual followers on GitHub - those who you follow but don't follow you back.

## 🎯 What Does This Block Do?

This block analyzes your GitHub following list and identifies users who don't follow you back. It's perfect for:

- **Cleaning up your following list**: Find accounts that don't engage with you
- **Social media management**: Maintain a balanced follower-following ratio  
- **Network analysis**: Understand your GitHub social connections

## ✨ Features

- **Easy to use**: Just input your GitHub username and token
- **Visual results**: Interactive HTML table showing non-mutual followers
- **Detailed information**: Shows avatar, name, follower count, and following count
- **Smart filtering**: Automatically excludes mutual followers
- **Batch processing**: Handles large following lists efficiently (up to 200 results)

## 📋 Requirements

To use this block, you need:

1. **GitHub Username**: Your GitHub account username
2. **GitHub Personal Access Token**: A token with appropriate permissions to read follower data

### How to Get a GitHub Token

1. Go to [GitHub Settings > Developer settings > Personal access tokens](https://github.com/settings/tokens)
2. Click "Generate new token"
3. Select appropriate scopes (you need access to read user data)
4. Copy the generated token

## 🚀 How to Use

1. **Add the block** to your OOMOL workflow
2. **Configure inputs**:
   - `username`: Enter your GitHub username (e.g., "tj")
   - `githubToken`: Enter your GitHub personal access token
3. **Run the workflow**
4. **View results**: The block will display a table with non-mutual followers

## 📊 Output Format

The block provides two types of output:

### Visual Display
- **Interactive HTML table** showing non-mutual followers with:
  - User avatar (profile picture)
  - Name/username (clickable link to profile)
  - Follower count
  - Following count

### Data Output
- **JSON string** containing detailed information about all non-mutual followers
- Can be used by other blocks in your workflow for further processing

## 💡 Example Results

When you run this block, you might see results like:

| Avatar | Name | Followers | Following |
|--------|------|-----------|-----------|
| ![avatar] | john_doe | 1,234 | 567 |
| ![avatar] | jane_smith | 890 | 432 |

*If all your followers are mutual, you'll see: "All followers are mutual."*

## 🔧 Technical Details

- **Runtime**: Node.js/TypeScript
- **API**: Uses GitHub GraphQL API for efficient data retrieval
- **Pagination**: Automatically handles large following lists
- **Rate limiting**: Respects GitHub API rate limits
- **Security**: Tokens are handled securely through OOMOL's secret management

## 🛠️ Installation

1. Import this package into your OOMOL workspace
2. The block will be available in your task library
3. Drag and drop into your workflow
4. Configure the inputs and you're ready to go!

## 🤝 Use Cases

- **Personal account management**: Keep your following list clean and relevant
- **Influencer analysis**: Understand engagement patterns in your network  
- **Research purposes**: Analyze social network structures on GitHub
- **Automated workflows**: Integrate with other blocks for comprehensive social media management

## 📈 Performance

- Processes up to 200 non-mutual followers per run
- Displays first 50 results in the visual table
- Efficient GraphQL queries minimize API calls
- Built-in pagination for large datasets

## 🔒 Privacy & Security

- Your GitHub token is securely stored using OOMOL's secret management
- No data is stored permanently - results are generated in real-time
- All API calls are made directly to GitHub's official API
- Your credentials are never exposed to other users

## Screenshot

![](./static/screenshot.png)

---

Ready to clean up your GitHub following list? Add this block to your workflow and discover who's not following you back! 🎯
