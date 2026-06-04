"use strict";

module.exports = function (t, a) {
	// normalizeOptions
	var opts = { foo: "raz", bar: "dwa" }, result;
	result = t.normalizeOptions(opts);
	a.not(result, opts, "Returns copy");
	a.deep(result, opts, "Plain");

	opts = { raz: "one", dwa: "two" };
	Object.defineProperty(opts, "get", {
		configurable: true,
		enumerable: true,
		get: function () { return this.dwa; }
	});
	opts = Object.create(opts);
	opts.trzy = "three";
	opts.cztery = "four";
	opts = Object.create(opts);
	opts.dwa = "two!";
	opts.trzy = "three!";
	opts.piec = "five";
	opts.szesc = "six";

	a.deep(
		t.normalizeOptions(opts),
		{
			raz: "one",
			dwa: "two!",
			trzy: "three!",
			cztery: "four",
			piec: "five",
			szesc: "six",
			get: "two!"
		},
		"Deep object"
	);

	a.deep(
		t.normalizeOptions({ marko: "raz", raz: "foo" }, opts, { szesc: "elo", siedem: "bibg" }),
		{
			marko: "raz",
			raz: "one",
			dwa: "two!",
			trzy: "three!",
			cztery: "four",
			piec: "five",
			szesc: "elo",
			siedem: "bibg",
			get: "two!"
		},
		"Multiple options"
	);

	// copy
	var oo = { 1: "raz", 2: "dwa", 3: "trzy" }, no = t.copy(oo);
	a.not(no, oo, "Return different object");
	a(JSON.stringify(no), JSON.stringify(oo), "Match properties and values");

	oo = {
		foo: "bar",
		raz: {
			dwa: "dwa",
			trzy: { cztery: "pięć", sześć: "siedem" },
			osiem: {},
			dziewięć: function () { return undefined; }
		},
		dziesięć: 10
	};
	oo.raz.rec = oo;

	no = t.copy(oo);
	a(oo.raz, no.raz, "Shallow");

	// contains
	a(t.contains("raz", ""), true, "Empty");
	a(t.contains("", ""), true, "Both Empty");
	a(t.contains("raz", "raz"), true, "Same");
	a(t.contains("razdwa", "raz"), true, "Starts with");
	a(t.contains("razdwa", "dwa"), true, "Ends with");
	a(t.contains("razdwa", "zdw"), true, "In middle");
	a(t.contains("", "raz"), false, "Something in empty");
	a(t.contains("az", "raz"), false, "Longer");
	a(t.contains("azasdfasdf", "azff"), false, "Not found");

	// map
	var obj = { 1: 1, 2: 2, 3: 3 };
	a.deep(t.map(obj, function (value, key) { return value + 1 + key; }), {
		1: "21",
		2: "32",
		3: "43"
	});
};
