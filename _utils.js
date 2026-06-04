"use strict";

exports.contains = function (str, searchString) { return str.indexOf(searchString) > -1; };

var assign = (exports.assign = function (target, src) {
	var key;
	for (key in src) target[key] = src[key];
	return target;
});

exports.copy = function (obj) { return assign({}, obj); };

exports.normalizeOptions = function (/* ...options */) {
	var result = Object.create(null);
	Array.prototype.forEach.call(arguments, function (options) {
		if (options === undefined || options === null) return;
		assign(result, options);
	});
	return result;
};

exports.map = function (obj, cb) {
	var result = {};
	Object.keys(obj).forEach(function (key) { result[key] = cb(obj[key], key); });
	return result;
};
