class StudyHubApp {
  constructor() {
    this.users = new Map();
    this.tasks = [];
    this.currentPage = 'login';
    this.currentUser = null;
    this.lastMessage = null;
    this.loginForm = { email: '', password: '' };
    this.taskForm = { title: '', responsible: null, dueDate: '' };
  }

  registerUser({ name, email, password, confirmed = true }) {
    this.users.set(email.toLowerCase(), {
      name,
      email: email.toLowerCase(),
      password,
      confirmed,
      failedAttempts: 0,
      lockedUntil: null
    });
  }

  navigateTo(page) {
    this.currentPage = page;
    this.lastMessage = null;
    if (page === 'login') {
      this.loginForm = { email: '', password: '' };
    } else if (page === 'tasks') {
      this.taskForm = { title: '', responsible: null, dueDate: '' };
    }
  }

  enterLoginCredentials(email, password) {
    this.loginForm.email = email;
    this.loginForm.password = password;
  }

  pressButton(buttonLabel) {
    if (buttonLabel === 'Log in') {
      this._handleLogin();
    } else if (buttonLabel === 'Save') {
      this._handleSaveTask();
    }
  }

  _handleLogin() {
    const email = this.loginForm.email.toLowerCase();
    const password = this.loginForm.password;
    const user = this.users.get(email);

    if (!user) {
      this.lastMessage = 'Invalid email or password';
      return;
    }

    if (user.lockedUntil && Date.now() < user.lockedUntil) {
      this.lastMessage = 'Account locked due to too many failed attempts. Try again in 10 minutes.';
      return;
    }

    if (user.password !== password) {
      user.failedAttempts += 1;
      if (user.failedAttempts >= 5) {
        user.lockedUntil = Date.now() + 10 * 60 * 1000;
        this.lastMessage = 'Account locked due to too many failed attempts. Try again in 10 minutes.';
      } else {
        this.lastMessage = 'Invalid email or password';
      }
      return;
    }

    if (!user.confirmed) {
      this.lastMessage = 'Please confirm your email address before logging in';
      return;
    }

    user.failedAttempts = 0;
    this.currentUser = user;
    this.currentPage = 'dashboard';
    this.lastMessage = null;
  }

  enterTaskTitle(title) {
    this.taskForm.title = title;
  }

  selectPersonResponsible(person) {
    this.taskForm.responsible = person;
  }

  enterTaskDueDate(dueDate) {
    this.taskForm.dueDate = dueDate;
  }

  _handleSaveTask() {
    const trimmedTitle = (this.taskForm.title || '').trim();
    if (!trimmedTitle) {
      this.lastMessage = 'Please enter a title';
      return;
    }

    const newTask = {
      id: this.tasks.length + 1,
      title: trimmedTitle,
      responsible: this.taskForm.responsible || 'Unassigned',
      dueDate: this.taskForm.dueDate || null
    };

    this.tasks.push(newTask);
    this.lastMessage = 'Task saved successfully';
    this.taskForm = { title: '', responsible: null, dueDate: '' };
  }
}

module.exports = { StudyHubApp };
