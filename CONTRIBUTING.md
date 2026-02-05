# Contributing to Magus Supremus

Thank you for your interest in contributing to Magus Supremus! This document provides guidelines and information for contributors.

## 🎯 Ways to Contribute

### 🐛 Bug Reports
- Use GitHub Issues to report bugs
- Include steps to reproduce the issue
- Provide browser and OS information
- Include screenshots if applicable

### 💡 Feature Requests
- Suggest new spells, mechanics, or improvements
- Use GitHub Discussions for feature ideas
- Explain the educational or gameplay value
- Consider implementation complexity

### 🔧 Code Contributions
- Fork the repository
- Create a feature branch
- Make your changes
- Test thoroughly
- Submit a pull request

### 📚 Content Contributions
- Add new Latin spells with accurate translations
- Improve existing spell descriptions
- Suggest educational enhancements
- Contribute to documentation

## 🛠️ Development Setup

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor or IDE
- Basic knowledge of HTML, CSS, and JavaScript

### Local Development
1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/magus-supremus.git
   cd magus-supremus
   ```

2. **Open the game**:
   - Simply open `index.html` in your browser
   - No build process or dependencies required

3. **Make changes**:
   - Edit files directly
   - Refresh browser to see changes
   - Use browser dev tools for debugging

## 📁 Project Structure

```
magus-supremus/
├── index.html          # Main game interface
├── script.js           # Core game logic (1900+ lines)
├── style.css           # Visual styling and animations
├── spells.js           # Complete spell database
├── spells.txt          # Original spell ideas and notes
├── README.md           # Project documentation
├── LICENSE             # MIT License
├── CHANGELOG.md        # Version history
├── CONTRIBUTING.md     # This file
└── .gitignore          # Git ignore rules
```

## 🎮 Code Guidelines

### JavaScript Style
- Use camelCase for variables and functions
- Use PascalCase for classes
- Add comments for complex logic
- Keep functions focused and readable
- Use const/let instead of var

### CSS Style
- Use kebab-case for class names
- Group related styles together
- Use CSS custom properties for colors
- Prefer CSS animations over JavaScript
- Maintain responsive design

### HTML Structure
- Use semantic HTML elements
- Include proper accessibility attributes
- Keep structure clean and organized
- Use meaningful IDs and classes

## 🔮 Adding New Spells

### Spell Structure
```javascript
{
    name: "Spell Name",
    phrase: "latin phrase here",
    translation: "english translation",
    effect: "description of what it does",
    manaCost: 20,
    power: 50,
    // Optional properties for special spells
    duration: 10000,        // For buffs/debuffs
    stunDuration: 5000,     // For stun spells
    poisonDuration: 10000,  // For poison spells
    parryDuration: 5000,    // For parry spells
    concussionDuration: 15000 // For concussion spells
}
```

### Spell Categories
- **healing**: Restore health
- **damage**: Deal damage to enemy
- **shield**: Absorb incoming damage
- **buff**: Enhance player abilities
- **debuff**: Impair enemy abilities
- **cleanse**: Remove negative effects
- **technical**: Advanced magical manipulation
- **puzzle**: Interactive minigames that lock enemies

### Latin Guidelines
- Use authentic Latin grammar and vocabulary
- Provide accurate English translations
- Consider difficulty progression (simple → complex)
- Research historical magical terminology
- Maintain thematic consistency

## 🎨 Visual Effects

### Adding Spell Animations
1. **Add to showSpellVisualEffect method** in script.js
2. **Create CSS animation** in style.css
3. **Use appropriate colors** for spell category
4. **Test on different screen sizes**

### Animation Guidelines
- Use CSS transforms for performance
- Keep animations under 2 seconds
- Provide visual feedback for all actions
- Maintain consistent styling
- Consider accessibility (motion sensitivity)

## 🧩 Puzzle System

### Creating New Puzzles
1. **Add spell to SPELLS.puzzle** in spells.js
2. **Create puzzle content method** in script.js
3. **Add puzzle logic method** for AI solving
4. **Style puzzle display** in style.css
5. **Test puzzle difficulty and timing**

### Puzzle Guidelines
- Keep puzzles simple and visual
- Ensure 8-25 second solve times
- Make difficulty match damage/duration
- Provide clear visual feedback
- Test on mobile devices

## 🤖 AI Behavior

### Modifying Enemy AI
The enemy AI is located in the `enemyCastSpell()` method in script.js:

- **Health-based decisions**: Different strategies at different HP levels
- **Status awareness**: Cleanses debuffs, responds to threats
- **Spell variety**: Uses all available spell categories
- **Mana management**: Conserves and uses mana strategically

### AI Guidelines
- Maintain challenging but fair difficulty
- Ensure AI uses new spells appropriately
- Test AI behavior in various scenarios
- Balance offensive and defensive strategies

## 🧪 Testing

### Manual Testing
- Test all spell categories and effects
- Verify visual effects work correctly
- Check responsive design on different screens
- Test anti-cheat system functionality
- Ensure accessibility features work

### Browser Testing
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

### Performance Testing
- Monitor memory usage during long games
- Check animation performance
- Verify no memory leaks
- Test with slow connections

## 📝 Documentation

### Code Documentation
- Comment complex algorithms
- Explain magical mechanics
- Document spell effect calculations
- Include usage examples

### User Documentation
- Update README.md for new features
- Add spell descriptions
- Include gameplay tips
- Maintain changelog

## 🎓 Educational Considerations

### Latin Accuracy
- Verify translations with Latin scholars
- Use classical Latin when possible
- Provide grammatical context
- Consider pronunciation guides

### Learning Value
- Balance fun with education
- Progressive difficulty curves
- Clear feedback on mistakes
- Encourage exploration and practice

## 🚀 Pull Request Process

1. **Fork and branch**: Create a feature branch from main
2. **Make changes**: Implement your feature or fix
3. **Test thoroughly**: Ensure no regressions
4. **Update documentation**: README, comments, changelog
5. **Submit PR**: Clear description of changes
6. **Address feedback**: Respond to review comments
7. **Merge**: Maintainer will merge when ready

### PR Guidelines
- One feature per pull request
- Clear, descriptive commit messages
- Include screenshots for visual changes
- Test on multiple browsers
- Update relevant documentation

## 🏆 Recognition

Contributors will be recognized in:
- GitHub contributors list
- Game credits (if applicable)
- Community acknowledgments
- Special thanks in releases

## 📞 Getting Help

- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: General questions and ideas
- **Code Review**: Feedback on pull requests
- **Documentation**: Check existing docs first

## 🎯 Contribution Ideas

### Beginner Friendly
- Add new simple Latin spells
- Fix typos and improve documentation
- Create additional visual effects
- Improve CSS styling and animations

### Intermediate
- Implement new puzzle types
- Enhance AI behavior
- Add new spell categories
- Improve mobile responsiveness

### Advanced
- Audio system implementation
- Multiplayer functionality
- Advanced visual effects
- Performance optimizations

---

Thank you for contributing to Magus Supremus! Together we can create the ultimate Latin typing game experience. ⚡🧙‍♂️✨

*"Magister fit, qui discere vult"* - "One becomes a master by wanting to learn"