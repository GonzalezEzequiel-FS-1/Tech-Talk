# Welcome to the Project

## Table of Contents

1. [Project Introduction](#project-introduction)
2. [Technical Points of Contact](#technical-points-of-contact)
3. [Goals and Milestones](#goals-and-milestones)
4. [Contribution Guidelines](#contribution-guidelines)
5. [JIRA Business Rules](#jira-business-rules)
6. [GitHub Business Rules](#github-business-rules)

## Project Introduction

Welcome to the Unofficial Full Sail Alumni Network. The core mission of this space is to allow Full Sail alumni another opportunity to network within their own community and with other communities of interest. The more we work and build together, the stronger our Full Sail community will become. If you're interested in contributing to the project, reach out to one of our technical points of contact listed below.

## Technical Points of Contact

- Project Manager - Ryan VerWey | [Email](mailto:rwverwey@student.fullsail.edu)
- Front End Lead - Brandon Brown | Email: TBD
- Back End Lead - Brad Beltowski | Email: TBD
- Cloud Architect - Brad Matera | Email: TBD

## Goals and Milestones

### Roadmap

1. Site and Database MVP Deployed at low/no cost
2. Integrate TechTalk Members
3. Mature project with group contributions
4. Present initial product to Web Chair and request to open project to all Web Development graduates
5. Measure scalability and make technical adjustments for increased volume
6. Mature features for integration with other degree programs
7. Invite collaborators from Cyber Security program
8. Present mature and scaled project to Web and Cyber chair and request to open project to all Alumni
9. Present completed Alumni networking project with empirical data showing success and use to Full Sail directors and request funding assistance
10. Accomplish any legal or policy requirements from Full Sail and transfer from kickstart funding to Full Sail funding
11. Promote this project within all Graduation Launch classes and to Alumni network via Official Social media
12. Project Complete, begin O&M

### Detailed Milestones

#### 1. Site and Database MVP Deployed at low/no cost

- [x] Design database schema for users, projects, and blog posts
- [x] Set up MongoDB Atlas free tier database
- [x] Create basic authentication system with JWT tokens
- [x] Develop core frontend components (React/Vite)
- [x] Implement basic CRUD operations for user profiles
- [x] Deploy to free hosting platform (Heroku)
- [x] Set up CI/CD pipeline for automated deployments

#### 2. Integrate TechTalk Members

- [ ] Create invitation system for TechTalk members
- [ ] Develop onboarding flow for new users
- [ ] Implement user verification process
- [ ] Set up initial user roles and permissions
- [ ] Create welcome messaging and tutorials
- [ ] Establish communication channels (Discord/Slack integration)
- [ ] Monitor initial user engagement and feedback

#### 3. Mature project with group contributions

- [ ] Establish code review process and standards
- [ ] Create comprehensive documentation for contributors
- [ ] Set up issue tracking and project management
- [ ] Implement automated testing suite
- [ ] Establish branching strategy and release process
- [ ] Create contributor guidelines and code of conduct
- [ ] Develop feature request and bug reporting system

#### 4. Present initial product to Web Chair and request to open project to all Web Development graduates

- [ ] Prepare comprehensive project presentation
- [ ] Document user metrics and engagement data
- [ ] Create demo environment for stakeholder review
- [ ] Compile user testimonials and feedback
- [ ] Schedule formal presentation with Web Chair
- [ ] Develop expansion plan for Web Development graduates
- [ ] Obtain formal approval for program expansion

#### 5. Measure scalability and make technical adjustments for increased volume

- [ ] Implement application performance monitoring
- [ ] Conduct load testing and performance analysis
- [ ] Optimize database queries and indexing
- [ ] Implement caching strategies (Redis/CDN)
- [ ] Scale hosting infrastructure as needed
- [ ] Monitor and optimize API response times
- [ ] Implement error tracking and alerting systems

#### 6. Mature features for integration with other degree programs

- [ ] Research requirements for other degree programs
- [ ] Design flexible data models for multiple programs
- [ ] Create program-specific user categories and features
- [ ] Develop cross-program networking capabilities
- [ ] Implement skill-based matching algorithms
- [ ] Create industry-specific project categories
- [ ] Test integration with pilot programs

#### 7. Invite collaborators from Cyber Security program

- [ ] Establish contact with Cyber Security program leadership
- [ ] Create security-focused features and categories
- [ ] Develop cybersecurity project templates
- [ ] Implement security-enhanced user verification
- [ ] Create cybersecurity-specific networking tools
- [ ] Onboard initial cybersecurity contributors
- [ ] Monitor cross-program collaboration effectiveness

#### 8. Present mature and scaled project to Web and Cyber chairs and request to open project to all Alumni

- [ ] Compile comprehensive usage statistics and metrics
- [ ] Document successful cross-program collaborations
- [ ] Prepare scalability and cost analysis report
- [ ] Create alumni network integration strategy
- [ ] Schedule joint presentation with both department chairs
- [ ] Develop comprehensive rollout plan for all alumni
- [ ] Obtain formal approval for full alumni access

#### 9. Present completed Alumni networking project with empirical data showing success and use to Full Sail directors and request funding assistance

- [ ] Compile detailed analytics and success metrics
- [ ] Document career advancement and networking outcomes
- [ ] Create comprehensive financial projection and funding request
- [ ] Prepare executive summary for Full Sail leadership
- [ ] Schedule presentation with Full Sail directors
- [ ] Develop sustainability and growth plan
- [ ] Submit formal funding proposal

#### 10. Accomplish any legal or policy requirements from Full Sail and transfer from kickstart funding to Full Sail funding

- [ ] Review and comply with Full Sail legal requirements
- [ ] Establish data privacy and security compliance
- [ ] Create formal partnership agreements
- [ ] Transfer intellectual property rights as needed
- [ ] Implement Full Sail branding and compliance standards
- [ ] Establish ongoing reporting and accountability measures
- [ ] Complete funding transition process

#### 11. Promote this project within all Graduation Launch classes and to Alumni network via Official Social media

- [ ] Develop comprehensive marketing strategy
- [ ] Create promotional materials and content
- [ ] Coordinate with Full Sail marketing department
- [ ] Launch official social media campaigns
- [ ] Integrate into Graduation Launch curriculum
- [ ] Create alumni outreach program
- [ ] Monitor adoption rates and engagement metrics

#### 12. Project Complete, begin O&M

- [ ] Establish ongoing maintenance procedures
- [ ] Create long-term feature roadmap
- [ ] Implement user feedback collection system
- [ ] Set up regular security audits and updates
- [ ] Establish performance monitoring and optimization
- [ ] Create disaster recovery and backup procedures
- [ ] Transition to operational support team

### Current Status

- [x] Scope and complete project MVP locally
- [x] Deploy project MVP at low to no cost
- [x] Build project structure and roadmap
- [x] Define business rules for contributions on GitHub
- [x] Prepare GitHub environment for contributions
- [ ] Invite initial TechTalk contributions as process stress test
- [ ] Open project contributions for all of TechTalk
- [ ] Allow project to mature until all feature milestones are completed
- [ ] Finalize deployment to Heroku (not AWS as initially planned)

## Contribution Guidelines

Welcome to the Full Sail Alumni Network project! We're excited to have full stack web developers contribute to this growing community platform. Please follow these guidelines to ensure smooth collaboration and maintain code quality.

### Getting Started

#### Prerequisites

- Node.js 20.x and npm 8.0.0+ (as specified in package.json engines)
- MongoDB Atlas account (free tier)
- Git and GitHub account
- Code editor (VS Code recommended)
- Basic understanding of MERN stack with Material-UI
- Google Developer Console account (for OAuth setup)

#### Development Environment Setup

1. Fork the repository on GitHub
2. Clone your fork locally: `git clone https://github.com/yourusername/Tech-Talk.git`
3. Install all dependencies:

   ```bash
   # Install root dependencies and both client/server
   npm run install:all
   ```

4. Copy environment files and configure your local settings:
   - Create `.env` in server directory with MongoDB URI, JWT secrets, Google OAuth credentials
   - Configure any client-side environment variables if needed
5. Start development servers (both client and server concurrently):

   ```bash
   # Starts both client and server in development mode
   npm run dev
   ```

   Or start them separately:

   ```bash
   # Terminal 1 - Server only
   npm run server:dev
   # Terminal 2 - Client only  
   npm run client:dev
   ```

### Code Standards

#### Technology Stack

- **Frontend**: React 19+, Vite, TailwindCSS, Material-UI (MUI), React Router, React Query
- **Backend**: Node.js 20.x, Express.js, Mongoose ODM, Passport.js
- **Database**: MongoDB Atlas
- **Authentication**: JWT with refresh tokens, Google OAuth2.0, Passport strategies
- **Deployment**: Heroku (full-stack deployment)
- **Additional Libraries**: Axios, Helmet, CORS, Express Rate Limit, Bcrypt

#### Code Style Guidelines

- **JavaScript**: Use ES6+ features, arrow functions, destructuring
- **React**: Functional components with hooks, no class components
- **File Naming**:
  - Components: PascalCase (e.g., `UserProfile.jsx`)
  - Utilities: camelCase (e.g., `authHelpers.js`)
  - Constants: UPPER_SNAKE_CASE (e.g., `API_ENDPOINTS.js`)
- **CSS**: Use Material-UI components primarily, TailwindCSS for utility classes, minimal custom CSS
- **API**: RESTful conventions with clear endpoint naming

#### Code Quality Requirements

- **ESLint**: All code must pass linting checks (configured for both client and server)
- **Testing**: Write unit tests using Vitest for both frontend and backend
- **Comments**: Document complex logic and API endpoints
- **Error Handling**: Implement proper try-catch blocks and user-friendly error messages
- **Security**:
  - Use Helmet for security headers
  - Implement rate limiting with express-rate-limit
  - Validate all inputs with express-validator
  - Use bcryptjs for password hashing
  - Store secrets in environment variables

### Contribution Workflow

#### Branch Strategy

- **main**: Production-ready code, protected branch
- **develop**: Integration branch for features
- **feature/**: New features (`feature/user-authentication`)
- **bugfix/**: Bug fixes (`bugfix/login-validation`)
- **hotfix/**: Critical production fixes (`hotfix/security-patch`)

#### Pull Request Process

1. Create feature branch from `develop`
2. Make changes following coding standards
3. Test thoroughly in local environment
4. Commit with clear, descriptive messages
5. Push branch and create pull request
6. Request review from at least 2 team members
7. Address feedback and make necessary changes
8. Merge after approval (squash commits for clean history)

#### Commit Message Format

```text
type(scope): description

[optional body]

[optional footer]
```

**Types**: feat, fix, docs, style, refactor, test, chore

**Example**: `feat(auth): implement JWT refresh token rotation`

### Issue Management

#### Before Creating Issues

1. Search existing issues to avoid duplicates
2. Check if it's already in progress
3. Review project roadmap and milestones

#### Issue Types and Labels

- **Bug**: Something isn't working (`bug`, `critical`, `frontend`, `backend`)
- **Feature**: New functionality (`enhancement`, `frontend`, `backend`, `database`)
- **Documentation**: Docs updates (`documentation`)
- **Performance**: Optimization needs (`performance`)
- **Security**: Security concerns (`security`)

### Communication Guidelines

#### Code Reviews

- Be constructive and respectful in feedback
- Focus on code quality, not personal preferences
- Suggest improvements with explanations
- Approve when code meets standards and requirements

#### General Communication

- Use GitHub discussions for architectural decisions
- Tag relevant team members for input
- Be patient and helpful with newer contributors
- Keep discussions focused and professional

### Development Best Practices

#### Frontend Development

- Use React hooks appropriately (useState, useEffect, useContext)
- Leverage Material-UI components for consistent design system
- Use React Query for server state management and caching
- Implement proper loading states and error boundaries
- Follow accessibility guidelines (Material-UI provides good defaults)
- Optimize components for performance (memo, callback, useMemo)
- Use TypeScript for complex components (gradual adoption planned)

#### Backend Development

- Use Passport.js for authentication strategies (JWT, Google OAuth)
- Implement proper middleware for security (Helmet, CORS, rate limiting)
- Use express-validator for input validation
- Implement comprehensive error handling with proper HTTP status codes
- Follow RESTful API design principles
- Use async/await for asynchronous operations
- Implement MongoDB transactions for complex operations
- Use proper session management with express-session

#### Database Design

- Design efficient schemas with proper indexing
- Use Mongoose for data validation and modeling
- Implement soft deletes where appropriate
- Consider data relationships and optimize queries

### Recognition and Rewards

#### Contributor Levels

- **Contributor**: Successfully merged 1+ pull requests
- **Regular Contributor**: 5+ merged PRs, active participation
- **Core Contributor**: 15+ merged PRs, mentors others
- **Maintainer**: Trusted with direct commit access

#### Recognition

- Contributors featured in README
- Special mentions in release notes
- Opportunity to present work in TechTalk meetings
- Potential recommendation letters for job applications

## JIRA Business Rules

### Issue Hierarchy and Definitions

#### Epics

**Definition**: Large features or initiatives that span multiple sprints and require significant development effort.

**Key Fields**:

- **Epic Name**: Clear, business-focused title (e.g., "User Authentication System")
- **Epic Summary**: Detailed description of the business value and scope
- **Business Value**: High/Medium/Low priority based on user impact
- **Target Release**: Planned release version or milestone
- **Acceptance Criteria**: High-level success metrics
- **Story Points**: Estimated effort (typically 50-200 points)

**Examples**:

- User Profile Management System
- Advanced Search and Filtering
- Real-time Messaging Platform
- Mobile Responsive Design Overhaul

#### Stories

**Definition**: User-focused features that deliver specific value and can be completed within 1-2 sprints.

**Key Fields**:

- **Summary**: User story format - "As a [user type], I want [functionality] so that [benefit]"
- **Description**: Detailed functional requirements and user scenarios
- **Acceptance Criteria**: Specific, testable conditions for completion
- **Story Points**: Effort estimation (1, 2, 3, 5, 8, 13, 21)
- **Priority**: Critical/High/Medium/Low
- **Components**: Frontend/Backend/Database/DevOps
- **Labels**: feature, enhancement, research, spike
- **Epic Link**: Associated epic

**Story Point Scale**:

- **1 Point**: Simple UI updates, text changes
- **2 Points**: Small component modifications
- **3 Points**: New component or API endpoint
- **5 Points**: Complex component with state management
- **8 Points**: Multiple related components or complex backend logic
- **13 Points**: Large feature requiring multiple files/components
- **21 Points**: Should be broken down into smaller stories

#### Tasks

**Definition**: Technical implementation work that supports story completion.

**Key Fields**:

- **Summary**: Technical task description
- **Description**: Implementation details, technical requirements
- **Assignee**: Developer responsible for completion
- **Original Estimate**: Time estimate in hours
- **Components**: Specific technology area
- **Parent Issue**: Linked story or epic
- **Status**: To Do/In Progress/Code Review/Testing/Done

**Task Types**:

- **Development**: Code implementation
- **Testing**: Unit/integration/E2E test creation
- **Documentation**: Technical docs, API documentation
- **DevOps**: Deployment, infrastructure, CI/CD
- **Research**: Technical investigation, proof of concept

#### Sub-tasks

**Definition**: Granular work items that break down tasks into specific, actionable steps.

**Key Fields**:

- **Summary**: Specific action to be taken
- **Description**: Step-by-step implementation details
- **Time Tracking**: Logged work and remaining estimates
- **Parent Task**: Linked task
- **Status**: To Do/In Progress/Done

**Sub-task Examples**:

- Create database migration for user profile fields
- Implement form validation for user registration
- Add unit tests for authentication middleware
- Update API documentation for new endpoints

### Workflow States

#### Story/Epic Workflow

1. **Backlog**: Identified but not yet planned
2. **Ready for Sprint**: Refined with acceptance criteria
3. **In Progress**: Actively being developed
4. **Code Review**: Pull request submitted
5. **Testing**: QA validation in progress
6. **Ready for Deploy**: Approved and ready for release
7. **Done**: Deployed and verified in production

#### Task/Sub-task Workflow

1. **To Do**: Ready to start
2. **In Progress**: Actively being worked on
3. **Code Review**: Awaiting peer review
4. **Testing**: Being validated
5. **Done**: Completed and verified

### Sprint Planning Guidelines

#### Sprint Duration

- **2-week sprints** for consistent delivery rhythm
- **Sprint capacity**: 40-60 story points per developer
- **Velocity tracking**: Monitor team performance over time

#### Definition of Ready (Stories)

- [ ] User story format with clear acceptance criteria
- [ ] Story points estimated by development team
- [ ] Dependencies identified and resolved
- [ ] Mockups/wireframes available (if UI work)
- [ ] Technical approach discussed and agreed upon

#### Definition of Done

- [ ] Code implemented according to acceptance criteria
- [ ] Unit tests written and passing
- [ ] Code reviewed and approved
- [ ] Integration tests passing
- [ ] Documentation updated
- [ ] Deployed to staging environment
- [ ] QA validation completed
- [ ] Product owner acceptance

### JIRA Issue Management

#### Priority Levels

- **Critical**: Production issues, security vulnerabilities
- **High**: Core features, blocking issues
- **Medium**: Important enhancements, non-blocking bugs
- **Low**: Nice-to-have features, minor improvements

#### Component Classification

- **Frontend**: React components, UI/UX, styling
- **Backend**: APIs, business logic, authentication
- **Database**: Schema changes, queries, migrations
- **DevOps**: Deployment, infrastructure, monitoring
- **Documentation**: User guides, technical docs
- **Testing**: Test automation, QA processes

## GitHub Business Rules

### Repository Structure and Permissions

#### Branch Protection Rules

**Main Branch (main)**:

- Require pull request reviews (minimum 2 reviewers)
- Dismiss stale reviews when new commits are pushed
- Require status checks to pass before merging
- Require branches to be up to date before merging
- Restrict pushes that create/modify/delete branch
- Allow force pushes: Disabled
- Allow deletions: Disabled

**Develop Branch (develop)**:

- Require pull request reviews (minimum 1 reviewer)
- Require status checks to pass before merging
- Require branches to be up to date before merging
- Allow force pushes: Disabled

#### Team Permissions

**Maintainers**:

- Admin access to repository
- Can merge to main and develop branches
- Can create/delete branches
- Can modify repository settings
- Can manage team permissions

**Core Contributors**:

- Write access to repository
- Can merge to develop branch (not main)
- Can create feature/bugfix branches
- Can review and approve pull requests
- Can assign issues and labels

**Contributors**:

- Read access to repository
- Can fork and create pull requests
- Can comment on issues and pull requests
- Can create issues
- Cannot push directly to any protected branch

#### Repository Settings

**General Settings**:

- Template repository: Disabled
- Issues: Enabled
- Projects: Enabled
- Wiki: Enabled (for documentation)
- Discussions: Enabled (for community)
- Sponsorships: Disabled

**Merge Settings**:

- Allow merge commits: Enabled
- Allow squash merging: Enabled (preferred)
- Allow rebase merging: Enabled
- Automatically delete merged branches: Enabled

### GitHub Issue Management

#### Issue Templates

**Bug Report Template**:

```yaml
name: Bug Report
about: Create a report to help us improve
title: '[BUG] '
labels: bug
assignees: ''

**Describe the bug**
A clear and concise description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected behavior**
A clear and concise description of what you expected to happen.

**Screenshots**
If applicable, add screenshots to help explain your problem.

**Environment:**
- OS: [e.g. Windows, macOS, Linux]
- Browser: [e.g. Chrome, Firefox, Safari]
- Version: [e.g. 22]
- Node.js version: [e.g. 18.17.0]

**Additional context**
Add any other context about the problem here.
```

**Feature Request Template**:

```yaml
name: Feature Request
about: Suggest an idea for this project
title: '[FEATURE] '
labels: enhancement
assignees: ''

**Is your feature request related to a problem? Please describe.**
A clear and concise description of what the problem is.

**Describe the solution you'd like**
A clear and concise description of what you want to happen.

**Describe alternatives you've considered**
A clear and concise description of any alternative solutions or features you've considered.

**Implementation suggestions**
If you have technical suggestions for implementation, please describe them here.

**Additional context**
Add any other context or screenshots about the feature request here.
```

**Task Template**:

```yaml
name: Task
about: Create a task for development work
title: '[TASK] '
labels: task
assignees: ''

**Description**
Clear description of the work to be done.

**Acceptance Criteria**
- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

**Technical Requirements**
- List any specific technical requirements
- Include API endpoints, database changes, etc.

**Dependencies**
- List any blocking issues or prerequisites
- Link to related issues using #issue-number

**Estimated Effort**
[Small/Medium/Large or specific hour estimate]
```

#### Issue Labels

**Type Labels**:

- `bug`: Something isn't working
- `enhancement`: New feature or request
- `documentation`: Improvements or additions to documentation
- `question`: Further information is requested
- `task`: Development work item

**Priority Labels**:

- `priority:critical`: Critical issues requiring immediate attention
- `priority:high`: High priority issues
- `priority:medium`: Medium priority issues
- `priority:low`: Low priority issues

**Component Labels**:

- `frontend`: React, UI, styling
- `backend`: Node.js, Express, APIs
- `database`: MongoDB, schema changes
- `devops`: Deployment, CI/CD, infrastructure
- `testing`: Test automation, QA

**Status Labels**:

- `needs-triage`: Requires initial review and classification
- `ready-for-dev`: Ready for development work
- `in-progress`: Currently being worked on
- `needs-review`: Awaiting code review
- `blocked`: Cannot proceed due to dependencies
- `wontfix`: Valid issue but won't be addressed

**Difficulty Labels**:

- `good-first-issue`: Good for newcomers
- `help-wanted`: Extra attention needed
- `beginner-friendly`: Suitable for new contributors

### Milestone Structure

#### Release Milestones

**v1.0.0 - MVP Release**:

- User authentication and authorization
- Basic user profiles
- Project showcase functionality
- Blog/article system
- Basic search and filtering

**v1.1.0 - Enhanced Features**:

- Advanced user profiles
- Real-time notifications
- Enhanced search capabilities
- Mobile responsiveness improvements
- Performance optimizations

**v1.2.0 - Community Features**:

- User messaging system
- Community forums/discussions
- Event management
- Skill endorsements
- Mentorship matching

**v2.0.0 - Advanced Platform**:

- Advanced analytics dashboard
- Integration with external platforms
- API for third-party developers
- Advanced admin tools
- Scalability improvements

#### Sprint Milestones

**Sprint Planning**:

- 2-week sprint cycles
- Sprint milestones created for each iteration
- Clear deliverables and acceptance criteria
- Linked to project roadmap items

### Pull Request Guidelines

#### PR Template

```markdown
## Description

Brief description of changes made.

## Type of Change

- [ ] Bug fix (non-breaking change which fixes an issue)
- [ ] New feature (non-breaking change which adds functionality)
- [ ] Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] Documentation update

## Testing

- [ ] Unit tests added/updated and passing
- [ ] Integration tests added/updated and passing
- [ ] Manual testing completed
- [ ] No console errors or warnings

## Checklist

- [ ] My code follows the project's style guidelines
- [ ] I have performed a self-review of my own code
- [ ] I have commented my code, particularly in hard-to-understand areas
- [ ] I have made corresponding changes to the documentation
- [ ] My changes generate no new warnings
- [ ] Any dependent changes have been merged and published

## Screenshots (if applicable)

Include screenshots of UI changes.

## Additional Notes

Any additional information reviewers should know.
```

#### Review Requirements

**Code Review Checklist**:

- [ ] Code follows established patterns and conventions
- [ ] Proper error handling implemented
- [ ] Security considerations addressed
- [ ] Performance implications considered
- [ ] Tests cover new functionality
- [ ] Documentation updated as needed
- [ ] No hardcoded values or credentials
- [ ] Accessibility standards met (for UI changes)

**Approval Process**:

1. **Automated Checks**: All CI/CD checks must pass
2. **Peer Review**: Minimum 1 approval for develop, 2 for main
3. **Testing**: Manual testing completed and documented
4. **Final Review**: Maintainer approval for main branch merges

### Automation and CI/CD

#### GitHub Actions Workflows

**Continuous Integration**:

- Run on all pull requests and pushes
- Execute linting (ESLint, Prettier)
- Run unit and integration tests
- Build frontend and backend
- Security vulnerability scanning

**Deployment**:

- Automatic deployment to staging on develop branch
- Manual deployment to production on main branch
- Environment-specific configuration management
- Database migration automation

**Code Quality**:

- Code coverage reporting
- Performance monitoring
- Dependency vulnerability checks
- License compliance checking

#### Required Status Checks

- `ci/build-frontend`: Frontend build successful
- `ci/build-backend`: Backend build successful
- `ci/test-unit`: Unit tests passing
- `ci/test-integration`: Integration tests passing
- `ci/lint`: Linting checks passing
- `ci/security-scan`: Security vulnerability scan clear
