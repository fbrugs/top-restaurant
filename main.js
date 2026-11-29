/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/contact.js"
/*!************************!*\
  !*** ./src/contact.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);\n\n\nconst contactInfo = [\n\t{\n\t\ttitle: \"Owner\",\n\t\tname: \"Fabian\",\n\t\tphone: 310612345678,\n\t\temail: \"realemail@notfake.com\"\n\t},\n\t{\n\t\ttitle: \"Manager\",\n\t\tname: \"Daelyn\",\n\t\tphone: 310687654321,\n\t\temail: \"reallyrealemail@notfake.com\"\n\t},\n\t{\n\t\ttitle: \"Receptionist\",\n\t\tname: \"Daughter\",\n\t\tphone: 310643218765,\n\t\temail: \"realreceptionist@notfake.com\"\n\t}\n]\n\n/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__() {\n\tconst content = document.querySelector(\"#content\");\n\tconst cardDiv = document.createElement(\"div\");\n\tcardDiv.classList.add(\"contact-card\");\n\t\n\tconst h = document.createElement(\"h1\");\n\th.classList.add(\"header\");\n\th.innerText = \"Contact Us\";\n\tcardDiv.appendChild(h);\n\n\tfor (const item of contactInfo) {\n\t\tconst contactPerson = document.createElement(\"div\");\n\t\tconst name = document.createElement(\"h2\");\n\t\tname.classList.add(\"contact-name\");\n\t\tconst title = document.createElement(\"p\");\n\t\tconst phone = document.createElement(\"p\");\n\t\tconst email = document.createElement(\"p\");\n\n\t\tname.innerText = item.name;\n\t\ttitle.innerText = item.title;\n\t\tphone.innerText = item.phone;\n\t\temail.innerText = item.email;\n\n\t\tcontactPerson.appendChild(name);\n\t\tcontactPerson.appendChild(title);\n\t\tcontactPerson.appendChild(phone);\n\t\tcontactPerson.appendChild(email);\n\n\t\tcardDiv.appendChild(contactPerson);\n\t}\n\tcontent.appendChild(cardDiv);\n}//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvY29udGFjdC5qcyIsIm1hcHBpbmdzIjoiOzs7OztBQUFzQjs7QUFFdEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsRUFBRTtBQUNGO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxFQUFFO0FBQ0Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUEsNkJBQWUsc0NBQVc7QUFDMUI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL3RvcC1yZXN0YXVyYW50Ly4vc3JjL2NvbnRhY3QuanM/MjU5OCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgXCIuL2NvbnRhY3QuY3NzXCJcblxuY29uc3QgY29udGFjdEluZm8gPSBbXG5cdHtcblx0XHR0aXRsZTogXCJPd25lclwiLFxuXHRcdG5hbWU6IFwiRmFiaWFuXCIsXG5cdFx0cGhvbmU6IDMxMDYxMjM0NTY3OCxcblx0XHRlbWFpbDogXCJyZWFsZW1haWxAbm90ZmFrZS5jb21cIlxuXHR9LFxuXHR7XG5cdFx0dGl0bGU6IFwiTWFuYWdlclwiLFxuXHRcdG5hbWU6IFwiRGFlbHluXCIsXG5cdFx0cGhvbmU6IDMxMDY4NzY1NDMyMSxcblx0XHRlbWFpbDogXCJyZWFsbHlyZWFsZW1haWxAbm90ZmFrZS5jb21cIlxuXHR9LFxuXHR7XG5cdFx0dGl0bGU6IFwiUmVjZXB0aW9uaXN0XCIsXG5cdFx0bmFtZTogXCJEYXVnaHRlclwiLFxuXHRcdHBob25lOiAzMTA2NDMyMTg3NjUsXG5cdFx0ZW1haWw6IFwicmVhbHJlY2VwdGlvbmlzdEBub3RmYWtlLmNvbVwiXG5cdH1cbl1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24oKSB7XG5cdGNvbnN0IGNvbnRlbnQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI2NvbnRlbnRcIik7XG5cdGNvbnN0IGNhcmREaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuXHRjYXJkRGl2LmNsYXNzTGlzdC5hZGQoXCJjb250YWN0LWNhcmRcIik7XG5cdFxuXHRjb25zdCBoID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImgxXCIpO1xuXHRoLmNsYXNzTGlzdC5hZGQoXCJoZWFkZXJcIik7XG5cdGguaW5uZXJUZXh0ID0gXCJDb250YWN0IFVzXCI7XG5cdGNhcmREaXYuYXBwZW5kQ2hpbGQoaCk7XG5cblx0Zm9yIChjb25zdCBpdGVtIG9mIGNvbnRhY3RJbmZvKSB7XG5cdFx0Y29uc3QgY29udGFjdFBlcnNvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG5cdFx0Y29uc3QgbmFtZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJoMlwiKTtcblx0XHRuYW1lLmNsYXNzTGlzdC5hZGQoXCJjb250YWN0LW5hbWVcIik7XG5cdFx0Y29uc3QgdGl0bGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKTtcblx0XHRjb25zdCBwaG9uZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuXHRcdGNvbnN0IGVtYWlsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG5cblx0XHRuYW1lLmlubmVyVGV4dCA9IGl0ZW0ubmFtZTtcblx0XHR0aXRsZS5pbm5lclRleHQgPSBpdGVtLnRpdGxlO1xuXHRcdHBob25lLmlubmVyVGV4dCA9IGl0ZW0ucGhvbmU7XG5cdFx0ZW1haWwuaW5uZXJUZXh0ID0gaXRlbS5lbWFpbDtcblxuXHRcdGNvbnRhY3RQZXJzb24uYXBwZW5kQ2hpbGQobmFtZSk7XG5cdFx0Y29udGFjdFBlcnNvbi5hcHBlbmRDaGlsZCh0aXRsZSk7XG5cdFx0Y29udGFjdFBlcnNvbi5hcHBlbmRDaGlsZChwaG9uZSk7XG5cdFx0Y29udGFjdFBlcnNvbi5hcHBlbmRDaGlsZChlbWFpbCk7XG5cblx0XHRjYXJkRGl2LmFwcGVuZENoaWxkKGNvbnRhY3RQZXJzb24pO1xuXHR9XG5cdGNvbnRlbnQuYXBwZW5kQ2hpbGQoY2FyZERpdik7XG59Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/contact.js\n\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);\n\n\nconst homeInfo = {\n\tname: \"The Velvet Table\",\n\tbio: \"The Velvet Table offers a sophisticated dining experience rooted in seasonal ingredients, artful plating, and warm hospitality. Join us for candlelit dinners, rare vintages, and unforgettable evenings.\",\n\topen: {\n\t\tMonday: \"Closed\",\n\t\tTuesday: \"Closed\",\n\t\tWednesday: \"5:30 PM - 10:30 PM\",\n\t\tThursday: \"5:30 PM - 10:30 PM\",\n\t\tFriday: \"5:00 PM - 11:30 PM\",\n\t\tSaturday: \"5:00 PM - 11:30 PM\",\n\t\tSunday: \"5:00 PM - 9:30 PM\",\n\t}\n}\n\n/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__() {\n\tconst content = document.querySelector(\"#content\");\n\n\tconst cardDiv = document.createElement(\"div\");\n\tcardDiv.classList.add(\"home-card\");\n\n\tconst name = document.createElement(\"h1\");\n\tname.classList.add(\"name\");\n\tname.innerText = homeInfo.name;\n\tconst bio = document.createElement(\"p\");\n\tbio.classList.add(\"bio\");\n\tbio.innerText = homeInfo.bio;\n\t\n\tcardDiv.appendChild(name);\n\tcardDiv.appendChild(bio);\n\n\tconst openingHours = document.createElement(\"div\");\n\topeningHours.classList.add(\"openingsHours\")\n\t\n\n\tfor (const [item, key] of Object.entries(homeInfo.open)) {\n\t\tconst p = document.createElement(\"p\");\n\t\tp.classList.add(\"openingsHours\")\n\t\tp.innerText = item + \": \" + key;\n\t\topeningHours.appendChild(p);\n\t}\n\n\tcardDiv.appendChild(openingHours)\n\n\tcontent.appendChild(cardDiv);\n}//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaG9tZS5qcyIsIm1hcHBpbmdzIjoiOzs7OztBQUFtQjs7QUFFbkI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUEsNkJBQWUsc0NBQVc7QUFDMUI7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTs7QUFFQTtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdG9wLXJlc3RhdXJhbnQvLi9zcmMvaG9tZS5qcz8wNjQ4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBcIi4vaG9tZS5jc3NcIlxuXG5jb25zdCBob21lSW5mbyA9IHtcblx0bmFtZTogXCJUaGUgVmVsdmV0IFRhYmxlXCIsXG5cdGJpbzogXCJUaGUgVmVsdmV0IFRhYmxlIG9mZmVycyBhIHNvcGhpc3RpY2F0ZWQgZGluaW5nIGV4cGVyaWVuY2Ugcm9vdGVkIGluIHNlYXNvbmFsIGluZ3JlZGllbnRzLCBhcnRmdWwgcGxhdGluZywgYW5kIHdhcm0gaG9zcGl0YWxpdHkuIEpvaW4gdXMgZm9yIGNhbmRsZWxpdCBkaW5uZXJzLCByYXJlIHZpbnRhZ2VzLCBhbmQgdW5mb3JnZXR0YWJsZSBldmVuaW5ncy5cIixcblx0b3Blbjoge1xuXHRcdE1vbmRheTogXCJDbG9zZWRcIixcblx0XHRUdWVzZGF5OiBcIkNsb3NlZFwiLFxuXHRcdFdlZG5lc2RheTogXCI1OjMwIFBNIC0gMTA6MzAgUE1cIixcblx0XHRUaHVyc2RheTogXCI1OjMwIFBNIC0gMTA6MzAgUE1cIixcblx0XHRGcmlkYXk6IFwiNTowMCBQTSAtIDExOjMwIFBNXCIsXG5cdFx0U2F0dXJkYXk6IFwiNTowMCBQTSAtIDExOjMwIFBNXCIsXG5cdFx0U3VuZGF5OiBcIjU6MDAgUE0gLSA5OjMwIFBNXCIsXG5cdH1cbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24oKSB7XG5cdGNvbnN0IGNvbnRlbnQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI2NvbnRlbnRcIik7XG5cblx0Y29uc3QgY2FyZERpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG5cdGNhcmREaXYuY2xhc3NMaXN0LmFkZChcImhvbWUtY2FyZFwiKTtcblxuXHRjb25zdCBuYW1lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImgxXCIpO1xuXHRuYW1lLmNsYXNzTGlzdC5hZGQoXCJuYW1lXCIpO1xuXHRuYW1lLmlubmVyVGV4dCA9IGhvbWVJbmZvLm5hbWU7XG5cdGNvbnN0IGJpbyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuXHRiaW8uY2xhc3NMaXN0LmFkZChcImJpb1wiKTtcblx0YmlvLmlubmVyVGV4dCA9IGhvbWVJbmZvLmJpbztcblx0XG5cdGNhcmREaXYuYXBwZW5kQ2hpbGQobmFtZSk7XG5cdGNhcmREaXYuYXBwZW5kQ2hpbGQoYmlvKTtcblxuXHRjb25zdCBvcGVuaW5nSG91cnMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuXHRvcGVuaW5nSG91cnMuY2xhc3NMaXN0LmFkZChcIm9wZW5pbmdzSG91cnNcIilcblx0XG5cblx0Zm9yIChjb25zdCBbaXRlbSwga2V5XSBvZiBPYmplY3QuZW50cmllcyhob21lSW5mby5vcGVuKSkge1xuXHRcdGNvbnN0IHAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKTtcblx0XHRwLmNsYXNzTGlzdC5hZGQoXCJvcGVuaW5nc0hvdXJzXCIpXG5cdFx0cC5pbm5lclRleHQgPSBpdGVtICsgXCI6IFwiICsga2V5O1xuXHRcdG9wZW5pbmdIb3Vycy5hcHBlbmRDaGlsZChwKTtcblx0fVxuXG5cdGNhcmREaXYuYXBwZW5kQ2hpbGQob3BlbmluZ0hvdXJzKVxuXG5cdGNvbnRlbnQuYXBwZW5kQ2hpbGQoY2FyZERpdik7XG59Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/home.js\n\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home.js */ \"./src/home.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _contact_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./contact.js */ \"./src/contact.js\");\n\n\n\n\n\n\nconst content = document.querySelector(\"#content\");\n\nfor (const item of document.querySelectorAll(\"button\")) {\n\titem.addEventListener(\"click\", (e) => {\n\t\tcontent.innerHTML = '';\n\t\tswitch (e.currentTarget.dataset.id) {\n\t\t\tcase \"home\":\n\t\t\t\t(0,_home_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\n\t\t\t\tbreak\n\t\t\tcase \"menu\":\n\t\t\t\t;(0,_menu_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\n\t\t\t\tbreak\n\t\t\tcase \"contact\":\n\t\t\t\t;(0,_contact_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])();\n\t\t\t\tbreak\n\t\t}\n\t})\n}\n\n;(0,_home_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFxQjtBQUNXO0FBQ0o7QUFDTTs7O0FBR2xDOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxJQUFJLG9EQUFRO0FBQ1o7QUFDQTtBQUNBLElBQUkscURBQUk7QUFDUjtBQUNBO0FBQ0EsSUFBSSx3REFBTztBQUNYO0FBQ0E7QUFDQSxFQUFFO0FBQ0Y7O0FBRUEscURBQVEiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly90b3AtcmVzdGF1cmFudC8uL3NyYy9pbmRleC5qcz8wMjVhIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBcIi4vc3R5bGVzLmNzc1wiXG5pbXBvcnQgaG9tZXBhZ2UgZnJvbSBcIi4vaG9tZS5qc1wiXG5pbXBvcnQgbWVudSBmcm9tIFwiLi9tZW51LmpzXCJcbmltcG9ydCBjb250YWN0IGZyb20gXCIuL2NvbnRhY3QuanNcIlxuXG5cbmNvbnN0IGNvbnRlbnQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI2NvbnRlbnRcIik7XG5cbmZvciAoY29uc3QgaXRlbSBvZiBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwiYnV0dG9uXCIpKSB7XG5cdGl0ZW0uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIChlKSA9PiB7XG5cdFx0Y29udGVudC5pbm5lckhUTUwgPSAnJztcblx0XHRzd2l0Y2ggKGUuY3VycmVudFRhcmdldC5kYXRhc2V0LmlkKSB7XG5cdFx0XHRjYXNlIFwiaG9tZVwiOlxuXHRcdFx0XHRob21lcGFnZSgpO1xuXHRcdFx0XHRicmVha1xuXHRcdFx0Y2FzZSBcIm1lbnVcIjpcblx0XHRcdFx0bWVudSgpO1xuXHRcdFx0XHRicmVha1xuXHRcdFx0Y2FzZSBcImNvbnRhY3RcIjpcblx0XHRcdFx0Y29udGFjdCgpO1xuXHRcdFx0XHRicmVha1xuXHRcdH1cblx0fSlcbn1cblxuaG9tZXBhZ2UoKTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);\n\n\nconst menu = [\n\t{\n\t\tname: \"Charred Octopus\",\n\t\tingredients: [\"Romesco\", \"crispy capers\", \"fingerling potatoes\", \"smoked paprika oil\"]\n\t},\n\t{\n\t\tname: \"Truffle Burrata\",\n\t\tingredients: [\"Heirloom tomatoes\", \"aged balsamic glaze\", \"toasted sourdough\", \"basil oil\"]\n\t},\n\t{\n\t\tname: \"Wagyu Beef Carpaccio\",\n\t\tingredients: [\"Shaved Parmigiano-Reggiano\", \"pickled shallots\", \"arugula\", \"lemon vinaigrette\"]\n\t},\n\t{\n\t\tname: \"Roasted Beet Tartare\",\n\t\tingredients: [\"Whipped goat cheese\", \"candied pistachios\", \"micro-herbs\", \"blood orange reduction\"]\n\t},\n\t{\n\t\tname: \"Pan-Seared Duck Breast\",\n\t\tingredients: [\"Blackberry demi-glace\", \"parsnip purée\", \"charred broccolini\"]\n\t},\n\t{\n\t\tname: \"Filet Mignon (8 oz)\",\n\t\tingredients: [\"Black garlic compound butter\", \"potato pavé\", \"roasted asparagus\"]\n\t},\n\t{\n\t\tname: \"Miso-Glazed Black Cod\",\n\t\tingredients: [\"Bok choy\", \"dashi broth\", \"crispy shallots\", \"sesame oil\"]\n\t},\n\t{\n\t\tname: \"Wild Mushroom Risotto\",\n\t\tingredients: [\"Arborio rice\", \"chanterelles\", \"white truffle oil\", \"aged pecorino\"]\n\t},\n\t{\n\t\tname: \"Dark Chocolate Torte\",\n\t\tingredients: [\"Salted caramel\", \"espresso Chantilly\", \"gold leaf\"]\n\t},\n\t{\n\t\tname: \"Vanilla Bean Crème Brûlée\",\n\t\tingredients: [\"Caramelized sugar crust\", \"fresh macerated berries\"]\n\t},\n\t{\n\t\tname: \"The Velvet Curtain\",\n\t\tingredients: [\"Bourbon\", \"black walnut bitters\", \"Luxardo cherry\", \"smoked cinnamon\"]\n\t},\n\t{\n\t\tname: \"Midnight in Paris\",\n\t\tingredients: [\"Gin\", \"crème de violette\", \"fresh lemon\", \"prosecco float\"]\n\t},\n\t{\n\t\tname: \"Smoked Fig Old Fashioned\",\n\t\tingredients: [\"Rye whiskey\", \"fig syrup\", \"Angostura bitters\", \"charred orange peel\"]\n\t}\n];\n\n\n/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__() {\n\tconst content = document.querySelector(\"#content\");\n\tconst cardDiv = document.createElement(\"div\");\n\tcardDiv.classList.add(\"menu-card\");\n\n\tconst h = document.createElement(\"h1\");\n\th.classList.add(\"header\");\n\th.innerText = \"Menu:\"\n\n\tconst menuLi = document.createElement(\"ul\");\n\tmenuLi.classList.add(\"menu-div\");\n\n\tfor (const obj of menu) {\n\t\tconst menuItem = document.createElement(\"li\");\n\t\tmenuItem.classList.add(\"menu-item\");\n\t\tconst h = document.createElement(\"h3\");\n\t\tconst p = document.createElement(\"p\");\n\t\tp.classList.add(\"ingredient\");\n\n\t\tfor (const items of obj.ingredients) {\n\t\t\tp.innerText += items + \", \";\n\t\t}\n\t\th.innerText = obj.name;\n\n\t\tmenuItem.appendChild(h);\n\t\tmenuItem.appendChild(p);\n\t\tmenuLi.appendChild(menuItem);\n\t}\n\n\tcardDiv.appendChild(h);\n\tcardDiv.appendChild(menuLi);\n\tcontent.appendChild(cardDiv);\n}//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvbWVudS5qcyIsIm1hcHBpbmdzIjoiOzs7OztBQUFtQjs7QUFFbkI7QUFDQTtBQUNBO0FBQ0E7QUFDQSxFQUFFO0FBQ0Y7QUFDQTtBQUNBO0FBQ0EsRUFBRTtBQUNGO0FBQ0E7QUFDQTtBQUNBLEVBQUU7QUFDRjtBQUNBO0FBQ0E7QUFDQSxFQUFFO0FBQ0Y7QUFDQTtBQUNBO0FBQ0EsRUFBRTtBQUNGO0FBQ0E7QUFDQTtBQUNBLEVBQUU7QUFDRjtBQUNBO0FBQ0E7QUFDQSxFQUFFO0FBQ0Y7QUFDQTtBQUNBO0FBQ0EsRUFBRTtBQUNGO0FBQ0E7QUFDQTtBQUNBLEVBQUU7QUFDRjtBQUNBO0FBQ0E7QUFDQSxFQUFFO0FBQ0Y7QUFDQTtBQUNBO0FBQ0EsRUFBRTtBQUNGO0FBQ0E7QUFDQTtBQUNBLEVBQUU7QUFDRjtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7QUFHQSw2QkFBZSxzQ0FBWTtBQUMzQjtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdG9wLXJlc3RhdXJhbnQvLi9zcmMvbWVudS5qcz8yM2I0Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBcIi4vbWVudS5jc3NcIlxuXG5jb25zdCBtZW51ID0gW1xuXHR7XG5cdFx0bmFtZTogXCJDaGFycmVkIE9jdG9wdXNcIixcblx0XHRpbmdyZWRpZW50czogW1wiUm9tZXNjb1wiLCBcImNyaXNweSBjYXBlcnNcIiwgXCJmaW5nZXJsaW5nIHBvdGF0b2VzXCIsIFwic21va2VkIHBhcHJpa2Egb2lsXCJdXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIlRydWZmbGUgQnVycmF0YVwiLFxuXHRcdGluZ3JlZGllbnRzOiBbXCJIZWlybG9vbSB0b21hdG9lc1wiLCBcImFnZWQgYmFsc2FtaWMgZ2xhemVcIiwgXCJ0b2FzdGVkIHNvdXJkb3VnaFwiLCBcImJhc2lsIG9pbFwiXVxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCJXYWd5dSBCZWVmIENhcnBhY2Npb1wiLFxuXHRcdGluZ3JlZGllbnRzOiBbXCJTaGF2ZWQgUGFybWlnaWFuby1SZWdnaWFub1wiLCBcInBpY2tsZWQgc2hhbGxvdHNcIiwgXCJhcnVndWxhXCIsIFwibGVtb24gdmluYWlncmV0dGVcIl1cblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiUm9hc3RlZCBCZWV0IFRhcnRhcmVcIixcblx0XHRpbmdyZWRpZW50czogW1wiV2hpcHBlZCBnb2F0IGNoZWVzZVwiLCBcImNhbmRpZWQgcGlzdGFjaGlvc1wiLCBcIm1pY3JvLWhlcmJzXCIsIFwiYmxvb2Qgb3JhbmdlIHJlZHVjdGlvblwiXVxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCJQYW4tU2VhcmVkIER1Y2sgQnJlYXN0XCIsXG5cdFx0aW5ncmVkaWVudHM6IFtcIkJsYWNrYmVycnkgZGVtaS1nbGFjZVwiLCBcInBhcnNuaXAgcHVyw6llXCIsIFwiY2hhcnJlZCBicm9jY29saW5pXCJdXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIkZpbGV0IE1pZ25vbiAoOCBveilcIixcblx0XHRpbmdyZWRpZW50czogW1wiQmxhY2sgZ2FybGljIGNvbXBvdW5kIGJ1dHRlclwiLCBcInBvdGF0byBwYXbDqVwiLCBcInJvYXN0ZWQgYXNwYXJhZ3VzXCJdXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIk1pc28tR2xhemVkIEJsYWNrIENvZFwiLFxuXHRcdGluZ3JlZGllbnRzOiBbXCJCb2sgY2hveVwiLCBcImRhc2hpIGJyb3RoXCIsIFwiY3Jpc3B5IHNoYWxsb3RzXCIsIFwic2VzYW1lIG9pbFwiXVxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCJXaWxkIE11c2hyb29tIFJpc290dG9cIixcblx0XHRpbmdyZWRpZW50czogW1wiQXJib3JpbyByaWNlXCIsIFwiY2hhbnRlcmVsbGVzXCIsIFwid2hpdGUgdHJ1ZmZsZSBvaWxcIiwgXCJhZ2VkIHBlY29yaW5vXCJdXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIkRhcmsgQ2hvY29sYXRlIFRvcnRlXCIsXG5cdFx0aW5ncmVkaWVudHM6IFtcIlNhbHRlZCBjYXJhbWVsXCIsIFwiZXNwcmVzc28gQ2hhbnRpbGx5XCIsIFwiZ29sZCBsZWFmXCJdXG5cdH0sXG5cdHtcblx0XHRuYW1lOiBcIlZhbmlsbGEgQmVhbiBDcsOobWUgQnLDu2zDqWVcIixcblx0XHRpbmdyZWRpZW50czogW1wiQ2FyYW1lbGl6ZWQgc3VnYXIgY3J1c3RcIiwgXCJmcmVzaCBtYWNlcmF0ZWQgYmVycmllc1wiXVxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCJUaGUgVmVsdmV0IEN1cnRhaW5cIixcblx0XHRpbmdyZWRpZW50czogW1wiQm91cmJvblwiLCBcImJsYWNrIHdhbG51dCBiaXR0ZXJzXCIsIFwiTHV4YXJkbyBjaGVycnlcIiwgXCJzbW9rZWQgY2lubmFtb25cIl1cblx0fSxcblx0e1xuXHRcdG5hbWU6IFwiTWlkbmlnaHQgaW4gUGFyaXNcIixcblx0XHRpbmdyZWRpZW50czogW1wiR2luXCIsIFwiY3LDqG1lIGRlIHZpb2xldHRlXCIsIFwiZnJlc2ggbGVtb25cIiwgXCJwcm9zZWNjbyBmbG9hdFwiXVxuXHR9LFxuXHR7XG5cdFx0bmFtZTogXCJTbW9rZWQgRmlnIE9sZCBGYXNoaW9uZWRcIixcblx0XHRpbmdyZWRpZW50czogW1wiUnllIHdoaXNrZXlcIiwgXCJmaWcgc3lydXBcIiwgXCJBbmdvc3R1cmEgYml0dGVyc1wiLCBcImNoYXJyZWQgb3JhbmdlIHBlZWxcIl1cblx0fVxuXTtcblxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiAoKSB7XG5cdGNvbnN0IGNvbnRlbnQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI2NvbnRlbnRcIik7XG5cdGNvbnN0IGNhcmREaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuXHRjYXJkRGl2LmNsYXNzTGlzdC5hZGQoXCJtZW51LWNhcmRcIik7XG5cblx0Y29uc3QgaCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJoMVwiKTtcblx0aC5jbGFzc0xpc3QuYWRkKFwiaGVhZGVyXCIpO1xuXHRoLmlubmVyVGV4dCA9IFwiTWVudTpcIlxuXG5cdGNvbnN0IG1lbnVMaSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJ1bFwiKTtcblx0bWVudUxpLmNsYXNzTGlzdC5hZGQoXCJtZW51LWRpdlwiKTtcblxuXHRmb3IgKGNvbnN0IG9iaiBvZiBtZW51KSB7XG5cdFx0Y29uc3QgbWVudUl0ZW0gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwibGlcIik7XG5cdFx0bWVudUl0ZW0uY2xhc3NMaXN0LmFkZChcIm1lbnUtaXRlbVwiKTtcblx0XHRjb25zdCBoID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImgzXCIpO1xuXHRcdGNvbnN0IHAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKTtcblx0XHRwLmNsYXNzTGlzdC5hZGQoXCJpbmdyZWRpZW50XCIpO1xuXG5cdFx0Zm9yIChjb25zdCBpdGVtcyBvZiBvYmouaW5ncmVkaWVudHMpIHtcblx0XHRcdHAuaW5uZXJUZXh0ICs9IGl0ZW1zICsgXCIsIFwiO1xuXHRcdH1cblx0XHRoLmlubmVyVGV4dCA9IG9iai5uYW1lO1xuXG5cdFx0bWVudUl0ZW0uYXBwZW5kQ2hpbGQoaCk7XG5cdFx0bWVudUl0ZW0uYXBwZW5kQ2hpbGQocCk7XG5cdFx0bWVudUxpLmFwcGVuZENoaWxkKG1lbnVJdGVtKTtcblx0fVxuXG5cdGNhcmREaXYuYXBwZW5kQ2hpbGQoaCk7XG5cdGNhcmREaXYuYXBwZW5kQ2hpbGQobWVudUxpKTtcblx0Y29udGVudC5hcHBlbmRDaGlsZChjYXJkRGl2KTtcbn0iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/menu.js\n\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/set anonymous default export name */
/******/ 	// set .name for anonymous default exports per ES spec
/******/ 	// skipped when the property is non-configurable (pre-ES2015 engines),
/******/ 	// where Object.defineProperty would throw
/******/ 	__webpack_require__.dn = (x) => {
/******/ 		var descriptor = Object.getOwnPropertyDescriptor(x, "name");
/******/ 		if (!descriptor || (!descriptor.writable && descriptor.configurable)) Object.defineProperty(x, "name", { value: "default", configurable: true });
/******/ 	};
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval-source-map devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;