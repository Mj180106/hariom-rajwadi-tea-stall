# Add Project to GitHub

## Steps to Complete:
- [ ] Initialize Git repository
- [ ] Add all files to Git
- [ ] Create initial commit
- [ ] Create GitHub repository
- [ ] Add remote origin
- [ ] Push to GitHub

## Commands:
```bash
cd Rajwadi-Tea
git init
git add .
git commit -m "Initial commit: Rajwadi-Tea website"
# Create GitHub repo manually or use GitHub CLI
gh repo create rajwadi-tea --public --source=. --remote=origin --push
# Or manually:
# git remote add origin https://github.com/YOUR_USERNAME/rajwadi-tea.git
# git push -u origin main
