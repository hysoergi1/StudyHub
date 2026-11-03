const assert = require('assert');
const { Before, Given, When, Then } = require('@cucumber/cucumber');
const { StudyHubApp } = require('../../src/studyhub');

Before(function () {
  this.app = new StudyHubApp();
  // Pre-register team accounts
  this.app.registerUser({
    name: 'Kristine',
    email: 'kristine@example.com',
    password: 'Secret123',
    confirmed: true
  });
  this.app.registerUser({
    name: 'Antonio',
    email: 'antonio@example.com',
    password: 'Secret123',
    confirmed: false
  });
  this.app.registerUser({
    name: 'Ergens',
    email: 'ergens@example.com',
    password: 'Secret123',
    confirmed: true
  });
});

// --- Login Steps ---

Given('the email address of {string} is confirmed', function (name) {
  const email = `${name.toLowerCase()}@example.com`;
  const user = this.app.users.get(email);
  assert.ok(user, `User ${name} should exist`);
  user.confirmed = true;
});

Given('the email address of {string} is not confirmed', function (name) {
  const email = `${name.toLowerCase()}@example.com`;
  const user = this.app.users.get(email);
  assert.ok(user, `User ${name} should exist`);
  user.confirmed = false;
});

Given('the student is on the login page', function () {
  this.app.navigateTo('login');
});

When('the student enters {string} and {string}', function (email, password) {
  this.app.enterLoginCredentials(email, password);
});

When('the student makes {int} failed login attempts for {string}', function (count, email) {
  for (let i = 0; i < count; i++) {
    this.app.enterLoginCredentials(email, `WrongAttempt${i + 1}`);
    this.app.pressButton('Log in');
  }
});

When('the student presses {string}', function (buttonLabel) {
  this.app.pressButton(buttonLabel);
});

Then('the student is redirected to the dashboard', function () {
  assert.strictEqual(this.app.currentPage, 'dashboard');
  assert.ok(this.app.currentUser !== null);
});

Then('the login is rejected with message {string}', function (expectedMessage) {
  assert.strictEqual(this.app.lastMessage, expectedMessage);
  assert.strictEqual(this.app.currentUser, null);
});

Then('the login is blocked with message {string}', function (expectedMessage) {
  assert.strictEqual(this.app.lastMessage, expectedMessage);
  assert.strictEqual(this.app.currentUser, null);
});

Then('the student remains on the login page', function () {
  assert.strictEqual(this.app.currentPage, 'login');
});

// --- Manage Tasks Steps ---

Given('the student {string} is logged in and on the task creation page', function (name) {
  const email = `${name.toLowerCase()}@example.com`;
  this.app.navigateTo('login');
  this.app.enterLoginCredentials(email, 'Secret123');
  this.app.pressButton('Log in');
  assert.strictEqual(this.app.currentPage, 'dashboard');
  this.app.navigateTo('tasks');
});

When('the student enters the task title {string}', function (title) {
  this.app.enterTaskTitle(title);
});

When('the student selects {string} as the person responsible', function (person) {
  this.app.selectPersonResponsible(person);
});

When('the student enters the due date {string}', function (dueDate) {
  this.app.enterTaskDueDate(dueDate);
});

Then('the task {string} is saved with responsible {string}', function (title, responsible) {
  const saved = this.app.tasks.find((t) => t.title === title);
  assert.ok(saved, `Expected task "${title}" to be saved`);
  assert.strictEqual(saved.responsible, responsible);
});

Then('the message {string} is shown', function (expectedMessage) {
  assert.strictEqual(this.app.lastMessage, expectedMessage);
});

Then('no task is saved', function () {
  assert.strictEqual(this.app.tasks.length, 0);
});
