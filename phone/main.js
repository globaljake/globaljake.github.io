(function(scope){
'use strict';

function F(arity, fun, wrapper) {
  wrapper.a = arity;
  wrapper.f = fun;
  return wrapper;
}

function F2(fun) {
  return F(2, fun, function(a) { return function(b) { return fun(a,b); }; })
}
function F3(fun) {
  return F(3, fun, function(a) {
    return function(b) { return function(c) { return fun(a, b, c); }; };
  });
}
function F4(fun) {
  return F(4, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return fun(a, b, c, d); }; }; };
  });
}
function F5(fun) {
  return F(5, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return fun(a, b, c, d, e); }; }; }; };
  });
}
function F6(fun) {
  return F(6, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return fun(a, b, c, d, e, f); }; }; }; }; };
  });
}
function F7(fun) {
  return F(7, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return fun(a, b, c, d, e, f, g); }; }; }; }; }; };
  });
}
function F8(fun) {
  return F(8, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return function(h) {
    return fun(a, b, c, d, e, f, g, h); }; }; }; }; }; }; };
  });
}
function F9(fun) {
  return F(9, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return function(h) { return function(i) {
    return fun(a, b, c, d, e, f, g, h, i); }; }; }; }; }; }; }; };
  });
}

function A2(fun, a, b) {
  return fun.a === 2 ? fun.f(a, b) : fun(a)(b);
}
function A3(fun, a, b, c) {
  return fun.a === 3 ? fun.f(a, b, c) : fun(a)(b)(c);
}
function A4(fun, a, b, c, d) {
  return fun.a === 4 ? fun.f(a, b, c, d) : fun(a)(b)(c)(d);
}
function A5(fun, a, b, c, d, e) {
  return fun.a === 5 ? fun.f(a, b, c, d, e) : fun(a)(b)(c)(d)(e);
}
function A6(fun, a, b, c, d, e, f) {
  return fun.a === 6 ? fun.f(a, b, c, d, e, f) : fun(a)(b)(c)(d)(e)(f);
}
function A7(fun, a, b, c, d, e, f, g) {
  return fun.a === 7 ? fun.f(a, b, c, d, e, f, g) : fun(a)(b)(c)(d)(e)(f)(g);
}
function A8(fun, a, b, c, d, e, f, g, h) {
  return fun.a === 8 ? fun.f(a, b, c, d, e, f, g, h) : fun(a)(b)(c)(d)(e)(f)(g)(h);
}
function A9(fun, a, b, c, d, e, f, g, h, i) {
  return fun.a === 9 ? fun.f(a, b, c, d, e, f, g, h, i) : fun(a)(b)(c)(d)(e)(f)(g)(h)(i);
}




// EQUALITY

function _Utils_eq(x, y)
{
	for (
		var pair, stack = [], isEqual = _Utils_eqHelp(x, y, 0, stack);
		isEqual && (pair = stack.pop());
		isEqual = _Utils_eqHelp(pair.a, pair.b, 0, stack)
		)
	{}

	return isEqual;
}

function _Utils_eqHelp(x, y, depth, stack)
{
	if (x === y)
	{
		return true;
	}

	if (typeof x !== 'object' || x === null || y === null)
	{
		typeof x === 'function' && _Debug_crash(5);
		return false;
	}

	if (depth > 100)
	{
		stack.push(_Utils_Tuple2(x,y));
		return true;
	}

	/**_UNUSED/
	if (x.$ === 'Set_elm_builtin')
	{
		x = $elm$core$Set$toList(x);
		y = $elm$core$Set$toList(y);
	}
	if (x.$ === 'RBNode_elm_builtin' || x.$ === 'RBEmpty_elm_builtin')
	{
		x = $elm$core$Dict$toList(x);
		y = $elm$core$Dict$toList(y);
	}
	//*/

	/**/
	if (x.$ < 0)
	{
		x = $elm$core$Dict$toList(x);
		y = $elm$core$Dict$toList(y);
	}
	//*/

	for (var key in x)
	{
		if (!_Utils_eqHelp(x[key], y[key], depth + 1, stack))
		{
			return false;
		}
	}
	return true;
}

var _Utils_equal = F2(_Utils_eq);
var _Utils_notEqual = F2(function(a, b) { return !_Utils_eq(a,b); });



// COMPARISONS

// Code in Generate/JavaScript.hs, Basics.js, and List.js depends on
// the particular integer values assigned to LT, EQ, and GT.

function _Utils_cmp(x, y, ord)
{
	if (typeof x !== 'object')
	{
		return x === y ? /*EQ*/ 0 : x < y ? /*LT*/ -1 : /*GT*/ 1;
	}

	/**_UNUSED/
	if (x instanceof String)
	{
		var a = x.valueOf();
		var b = y.valueOf();
		return a === b ? 0 : a < b ? -1 : 1;
	}
	//*/

	/**/
	if (typeof x.$ === 'undefined')
	//*/
	/**_UNUSED/
	if (x.$[0] === '#')
	//*/
	{
		return (ord = _Utils_cmp(x.a, y.a))
			? ord
			: (ord = _Utils_cmp(x.b, y.b))
				? ord
				: _Utils_cmp(x.c, y.c);
	}

	// traverse conses until end of a list or a mismatch
	for (; x.b && y.b && !(ord = _Utils_cmp(x.a, y.a)); x = x.b, y = y.b) {} // WHILE_CONSES
	return ord || (x.b ? /*GT*/ 1 : y.b ? /*LT*/ -1 : /*EQ*/ 0);
}

var _Utils_lt = F2(function(a, b) { return _Utils_cmp(a, b) < 0; });
var _Utils_le = F2(function(a, b) { return _Utils_cmp(a, b) < 1; });
var _Utils_gt = F2(function(a, b) { return _Utils_cmp(a, b) > 0; });
var _Utils_ge = F2(function(a, b) { return _Utils_cmp(a, b) >= 0; });

var _Utils_compare = F2(function(x, y)
{
	var n = _Utils_cmp(x, y);
	return n < 0 ? $elm$core$Basics$LT : n ? $elm$core$Basics$GT : $elm$core$Basics$EQ;
});


// COMMON VALUES

var _Utils_Tuple0 = 0;
var _Utils_Tuple0_UNUSED = { $: '#0' };

function _Utils_Tuple2(a, b) { return { a: a, b: b }; }
function _Utils_Tuple2_UNUSED(a, b) { return { $: '#2', a: a, b: b }; }

function _Utils_Tuple3(a, b, c) { return { a: a, b: b, c: c }; }
function _Utils_Tuple3_UNUSED(a, b, c) { return { $: '#3', a: a, b: b, c: c }; }

function _Utils_chr(c) { return c; }
function _Utils_chr_UNUSED(c) { return new String(c); }


// RECORDS

function _Utils_update(oldRecord, updatedFields)
{
	var newRecord = {};

	for (var key in oldRecord)
	{
		newRecord[key] = oldRecord[key];
	}

	for (var key in updatedFields)
	{
		newRecord[key] = updatedFields[key];
	}

	return newRecord;
}


// APPEND

var _Utils_append = F2(_Utils_ap);

function _Utils_ap(xs, ys)
{
	// append Strings
	if (typeof xs === 'string')
	{
		return xs + ys;
	}

	// append Lists
	if (!xs.b)
	{
		return ys;
	}
	var root = _List_Cons(xs.a, ys);
	xs = xs.b
	for (var curr = root; xs.b; xs = xs.b) // WHILE_CONS
	{
		curr = curr.b = _List_Cons(xs.a, ys);
	}
	return root;
}



var _List_Nil = { $: 0 };
var _List_Nil_UNUSED = { $: '[]' };

function _List_Cons(hd, tl) { return { $: 1, a: hd, b: tl }; }
function _List_Cons_UNUSED(hd, tl) { return { $: '::', a: hd, b: tl }; }


var _List_cons = F2(_List_Cons);

function _List_fromArray(arr)
{
	var out = _List_Nil;
	for (var i = arr.length; i--; )
	{
		out = _List_Cons(arr[i], out);
	}
	return out;
}

function _List_toArray(xs)
{
	for (var out = []; xs.b; xs = xs.b) // WHILE_CONS
	{
		out.push(xs.a);
	}
	return out;
}

var _List_map2 = F3(function(f, xs, ys)
{
	for (var arr = []; xs.b && ys.b; xs = xs.b, ys = ys.b) // WHILE_CONSES
	{
		arr.push(A2(f, xs.a, ys.a));
	}
	return _List_fromArray(arr);
});

var _List_map3 = F4(function(f, xs, ys, zs)
{
	for (var arr = []; xs.b && ys.b && zs.b; xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A3(f, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_map4 = F5(function(f, ws, xs, ys, zs)
{
	for (var arr = []; ws.b && xs.b && ys.b && zs.b; ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A4(f, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_map5 = F6(function(f, vs, ws, xs, ys, zs)
{
	for (var arr = []; vs.b && ws.b && xs.b && ys.b && zs.b; vs = vs.b, ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A5(f, vs.a, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_sortBy = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		return _Utils_cmp(f(a), f(b));
	}));
});

var _List_sortWith = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		var ord = A2(f, a, b);
		return ord === $elm$core$Basics$EQ ? 0 : ord === $elm$core$Basics$LT ? -1 : 1;
	}));
});



var _JsArray_empty = [];

function _JsArray_singleton(value)
{
    return [value];
}

function _JsArray_length(array)
{
    return array.length;
}

var _JsArray_initialize = F3(function(size, offset, func)
{
    var result = new Array(size);

    for (var i = 0; i < size; i++)
    {
        result[i] = func(offset + i);
    }

    return result;
});

var _JsArray_initializeFromList = F2(function (max, ls)
{
    var result = new Array(max);

    for (var i = 0; i < max && ls.b; i++)
    {
        result[i] = ls.a;
        ls = ls.b;
    }

    result.length = i;
    return _Utils_Tuple2(result, ls);
});

var _JsArray_unsafeGet = F2(function(index, array)
{
    return array[index];
});

var _JsArray_unsafeSet = F3(function(index, value, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[index] = value;
    return result;
});

var _JsArray_push = F2(function(value, array)
{
    var length = array.length;
    var result = new Array(length + 1);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[length] = value;
    return result;
});

var _JsArray_foldl = F3(function(func, acc, array)
{
    var length = array.length;

    for (var i = 0; i < length; i++)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

var _JsArray_foldr = F3(function(func, acc, array)
{
    for (var i = array.length - 1; i >= 0; i--)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

var _JsArray_map = F2(function(func, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = func(array[i]);
    }

    return result;
});

var _JsArray_indexedMap = F3(function(func, offset, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = A2(func, offset + i, array[i]);
    }

    return result;
});

var _JsArray_slice = F3(function(from, to, array)
{
    return array.slice(from, to);
});

var _JsArray_appendN = F3(function(n, dest, source)
{
    var destLen = dest.length;
    var itemsToCopy = n - destLen;

    if (itemsToCopy > source.length)
    {
        itemsToCopy = source.length;
    }

    var size = destLen + itemsToCopy;
    var result = new Array(size);

    for (var i = 0; i < destLen; i++)
    {
        result[i] = dest[i];
    }

    for (var i = 0; i < itemsToCopy; i++)
    {
        result[i + destLen] = source[i];
    }

    return result;
});



// LOG

var _Debug_log = F2(function(tag, value)
{
	return value;
});

var _Debug_log_UNUSED = F2(function(tag, value)
{
	console.log(tag + ': ' + _Debug_toString(value));
	return value;
});


// TODOS

function _Debug_todo(moduleName, region)
{
	return function(message) {
		_Debug_crash(8, moduleName, region, message);
	};
}

function _Debug_todoCase(moduleName, region, value)
{
	return function(message) {
		_Debug_crash(9, moduleName, region, value, message);
	};
}


// TO STRING

function _Debug_toString(value)
{
	return '<internals>';
}

function _Debug_toString_UNUSED(value)
{
	return _Debug_toAnsiString(false, value);
}

function _Debug_toAnsiString(ansi, value)
{
	if (typeof value === 'function')
	{
		return _Debug_internalColor(ansi, '<function>');
	}

	if (typeof value === 'boolean')
	{
		return _Debug_ctorColor(ansi, value ? 'True' : 'False');
	}

	if (typeof value === 'number')
	{
		return _Debug_numberColor(ansi, value + '');
	}

	if (value instanceof String)
	{
		return _Debug_charColor(ansi, "'" + _Debug_addSlashes(value, true) + "'");
	}

	if (typeof value === 'string')
	{
		return _Debug_stringColor(ansi, '"' + _Debug_addSlashes(value, false) + '"');
	}

	if (typeof value === 'object' && '$' in value)
	{
		var tag = value.$;

		if (typeof tag === 'number')
		{
			return _Debug_internalColor(ansi, '<internals>');
		}

		if (tag[0] === '#')
		{
			var output = [];
			for (var k in value)
			{
				if (k === '$') continue;
				output.push(_Debug_toAnsiString(ansi, value[k]));
			}
			return '(' + output.join(',') + ')';
		}

		if (tag === 'Set_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Set')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Set$toList(value));
		}

		if (tag === 'RBNode_elm_builtin' || tag === 'RBEmpty_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Dict')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Dict$toList(value));
		}

		if (tag === 'Array_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Array')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Array$toList(value));
		}

		if (tag === '::' || tag === '[]')
		{
			var output = '[';

			value.b && (output += _Debug_toAnsiString(ansi, value.a), value = value.b)

			for (; value.b; value = value.b) // WHILE_CONS
			{
				output += ',' + _Debug_toAnsiString(ansi, value.a);
			}
			return output + ']';
		}

		var output = '';
		for (var i in value)
		{
			if (i === '$') continue;
			var str = _Debug_toAnsiString(ansi, value[i]);
			var c0 = str[0];
			var parenless = c0 === '{' || c0 === '(' || c0 === '[' || c0 === '<' || c0 === '"' || str.indexOf(' ') < 0;
			output += ' ' + (parenless ? str : '(' + str + ')');
		}
		return _Debug_ctorColor(ansi, tag) + output;
	}

	if (typeof DataView === 'function' && value instanceof DataView)
	{
		return _Debug_stringColor(ansi, '<' + value.byteLength + ' bytes>');
	}

	if (typeof File !== 'undefined' && value instanceof File)
	{
		return _Debug_internalColor(ansi, '<' + value.name + '>');
	}

	if (typeof value === 'object')
	{
		var output = [];
		for (var key in value)
		{
			var field = key[0] === '_' ? key.slice(1) : key;
			output.push(_Debug_fadeColor(ansi, field) + ' = ' + _Debug_toAnsiString(ansi, value[key]));
		}
		if (output.length === 0)
		{
			return '{}';
		}
		return '{ ' + output.join(', ') + ' }';
	}

	return _Debug_internalColor(ansi, '<internals>');
}

function _Debug_addSlashes(str, isChar)
{
	var s = str
		.replace(/\\/g, '\\\\')
		.replace(/\n/g, '\\n')
		.replace(/\t/g, '\\t')
		.replace(/\r/g, '\\r')
		.replace(/\v/g, '\\v')
		.replace(/\0/g, '\\0');

	if (isChar)
	{
		return s.replace(/\'/g, '\\\'');
	}
	else
	{
		return s.replace(/\"/g, '\\"');
	}
}

function _Debug_ctorColor(ansi, string)
{
	return ansi ? '\x1b[96m' + string + '\x1b[0m' : string;
}

function _Debug_numberColor(ansi, string)
{
	return ansi ? '\x1b[95m' + string + '\x1b[0m' : string;
}

function _Debug_stringColor(ansi, string)
{
	return ansi ? '\x1b[93m' + string + '\x1b[0m' : string;
}

function _Debug_charColor(ansi, string)
{
	return ansi ? '\x1b[92m' + string + '\x1b[0m' : string;
}

function _Debug_fadeColor(ansi, string)
{
	return ansi ? '\x1b[37m' + string + '\x1b[0m' : string;
}

function _Debug_internalColor(ansi, string)
{
	return ansi ? '\x1b[36m' + string + '\x1b[0m' : string;
}

function _Debug_toHexDigit(n)
{
	return String.fromCharCode(n < 10 ? 48 + n : 55 + n);
}


// CRASH


function _Debug_crash(identifier)
{
	throw new Error('https://github.com/elm/core/blob/1.0.0/hints/' + identifier + '.md');
}


function _Debug_crash_UNUSED(identifier, fact1, fact2, fact3, fact4)
{
	switch(identifier)
	{
		case 0:
			throw new Error('What node should I take over? In JavaScript I need something like:\n\n    Elm.Main.init({\n        node: document.getElementById("elm-node")\n    })\n\nYou need to do this with any Browser.sandbox or Browser.element program.');

		case 1:
			throw new Error('Browser.application programs cannot handle URLs like this:\n\n    ' + document.location.href + '\n\nWhat is the root? The root of your file system? Try looking at this program with `elm reactor` or some other server.');

		case 2:
			var jsonErrorString = fact1;
			throw new Error('Problem with the flags given to your Elm program on initialization.\n\n' + jsonErrorString);

		case 3:
			var portName = fact1;
			throw new Error('There can only be one port named `' + portName + '`, but your program has multiple.');

		case 4:
			var portName = fact1;
			var problem = fact2;
			throw new Error('Trying to send an unexpected type of value through port `' + portName + '`:\n' + problem);

		case 5:
			throw new Error('Trying to use `(==)` on functions.\nThere is no way to know if functions are "the same" in the Elm sense.\nRead more about this at https://package.elm-lang.org/packages/elm/core/latest/Basics#== which describes why it is this way and what the better version will look like.');

		case 6:
			var moduleName = fact1;
			throw new Error('Your page is loading multiple Elm scripts with a module named ' + moduleName + '. Maybe a duplicate script is getting loaded accidentally? If not, rename one of them so I know which is which!');

		case 8:
			var moduleName = fact1;
			var region = fact2;
			var message = fact3;
			throw new Error('TODO in module `' + moduleName + '` ' + _Debug_regionToString(region) + '\n\n' + message);

		case 9:
			var moduleName = fact1;
			var region = fact2;
			var value = fact3;
			var message = fact4;
			throw new Error(
				'TODO in module `' + moduleName + '` from the `case` expression '
				+ _Debug_regionToString(region) + '\n\nIt received the following value:\n\n    '
				+ _Debug_toString(value).replace('\n', '\n    ')
				+ '\n\nBut the branch that handles it says:\n\n    ' + message.replace('\n', '\n    ')
			);

		case 10:
			throw new Error('Bug in https://github.com/elm/virtual-dom/issues');

		case 11:
			throw new Error('Cannot perform mod 0. Division by zero error.');
	}
}

function _Debug_regionToString(region)
{
	if (region.az.d_ === region.aR.d_)
	{
		return 'on line ' + region.az.d_;
	}
	return 'on lines ' + region.az.d_ + ' through ' + region.aR.d_;
}



// MATH

var _Basics_add = F2(function(a, b) { return a + b; });
var _Basics_sub = F2(function(a, b) { return a - b; });
var _Basics_mul = F2(function(a, b) { return a * b; });
var _Basics_fdiv = F2(function(a, b) { return a / b; });
var _Basics_idiv = F2(function(a, b) { return (a / b) | 0; });
var _Basics_pow = F2(Math.pow);

var _Basics_remainderBy = F2(function(b, a) { return a % b; });

// https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/divmodnote-letter.pdf
var _Basics_modBy = F2(function(modulus, x)
{
	var answer = x % modulus;
	return modulus === 0
		? _Debug_crash(11)
		:
	((answer > 0 && modulus < 0) || (answer < 0 && modulus > 0))
		? answer + modulus
		: answer;
});


// TRIGONOMETRY

var _Basics_pi = Math.PI;
var _Basics_e = Math.E;
var _Basics_cos = Math.cos;
var _Basics_sin = Math.sin;
var _Basics_tan = Math.tan;
var _Basics_acos = Math.acos;
var _Basics_asin = Math.asin;
var _Basics_atan = Math.atan;
var _Basics_atan2 = F2(Math.atan2);


// MORE MATH

function _Basics_toFloat(x) { return x; }
function _Basics_truncate(n) { return n | 0; }
function _Basics_isInfinite(n) { return n === Infinity || n === -Infinity; }

var _Basics_ceiling = Math.ceil;
var _Basics_floor = Math.floor;
var _Basics_round = Math.round;
var _Basics_sqrt = Math.sqrt;
var _Basics_log = Math.log;
var _Basics_isNaN = isNaN;


// BOOLEANS

function _Basics_not(bool) { return !bool; }
var _Basics_and = F2(function(a, b) { return a && b; });
var _Basics_or  = F2(function(a, b) { return a || b; });
var _Basics_xor = F2(function(a, b) { return a !== b; });



var _String_cons = F2(function(chr, str)
{
	return chr + str;
});

function _String_uncons(string)
{
	var word = string.charCodeAt(0);
	return !isNaN(word)
		? $elm$core$Maybe$Just(
			0xD800 <= word && word <= 0xDBFF
				? _Utils_Tuple2(_Utils_chr(string[0] + string[1]), string.slice(2))
				: _Utils_Tuple2(_Utils_chr(string[0]), string.slice(1))
		)
		: $elm$core$Maybe$Nothing;
}

var _String_append = F2(function(a, b)
{
	return a + b;
});

function _String_length(str)
{
	return str.length;
}

var _String_map = F2(function(func, string)
{
	var len = string.length;
	var array = new Array(len);
	var i = 0;
	while (i < len)
	{
		var word = string.charCodeAt(i);
		if (0xD800 <= word && word <= 0xDBFF)
		{
			array[i] = func(_Utils_chr(string[i] + string[i+1]));
			i += 2;
			continue;
		}
		array[i] = func(_Utils_chr(string[i]));
		i++;
	}
	return array.join('');
});

var _String_filter = F2(function(isGood, str)
{
	var arr = [];
	var len = str.length;
	var i = 0;
	while (i < len)
	{
		var char = str[i];
		var word = str.charCodeAt(i);
		i++;
		if (0xD800 <= word && word <= 0xDBFF)
		{
			char += str[i];
			i++;
		}

		if (isGood(_Utils_chr(char)))
		{
			arr.push(char);
		}
	}
	return arr.join('');
});

function _String_reverse(str)
{
	var len = str.length;
	var arr = new Array(len);
	var i = 0;
	while (i < len)
	{
		var word = str.charCodeAt(i);
		if (0xD800 <= word && word <= 0xDBFF)
		{
			arr[len - i] = str[i + 1];
			i++;
			arr[len - i] = str[i - 1];
			i++;
		}
		else
		{
			arr[len - i] = str[i];
			i++;
		}
	}
	return arr.join('');
}

var _String_foldl = F3(function(func, state, string)
{
	var len = string.length;
	var i = 0;
	while (i < len)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		i++;
		if (0xD800 <= word && word <= 0xDBFF)
		{
			char += string[i];
			i++;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

var _String_foldr = F3(function(func, state, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

var _String_split = F2(function(sep, str)
{
	return str.split(sep);
});

var _String_join = F2(function(sep, strs)
{
	return strs.join(sep);
});

var _String_slice = F3(function(start, end, str) {
	return str.slice(start, end);
});

function _String_trim(str)
{
	return str.trim();
}

function _String_trimLeft(str)
{
	return str.replace(/^\s+/, '');
}

function _String_trimRight(str)
{
	return str.replace(/\s+$/, '');
}

function _String_words(str)
{
	return _List_fromArray(str.trim().split(/\s+/g));
}

function _String_lines(str)
{
	return _List_fromArray(str.split(/\r\n|\r|\n/g));
}

function _String_toUpper(str)
{
	return str.toUpperCase();
}

function _String_toLower(str)
{
	return str.toLowerCase();
}

var _String_any = F2(function(isGood, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (isGood(_Utils_chr(char)))
		{
			return true;
		}
	}
	return false;
});

var _String_all = F2(function(isGood, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (!isGood(_Utils_chr(char)))
		{
			return false;
		}
	}
	return true;
});

var _String_contains = F2(function(sub, str)
{
	return str.indexOf(sub) > -1;
});

var _String_startsWith = F2(function(sub, str)
{
	return str.indexOf(sub) === 0;
});

var _String_endsWith = F2(function(sub, str)
{
	return str.length >= sub.length &&
		str.lastIndexOf(sub) === str.length - sub.length;
});

var _String_indexes = F2(function(sub, str)
{
	var subLen = sub.length;

	if (subLen < 1)
	{
		return _List_Nil;
	}

	var i = 0;
	var is = [];

	while ((i = str.indexOf(sub, i)) > -1)
	{
		is.push(i);
		i = i + subLen;
	}

	return _List_fromArray(is);
});


// TO STRING

function _String_fromNumber(number)
{
	return number + '';
}


// INT CONVERSIONS

function _String_toInt(str)
{
	var total = 0;
	var code0 = str.charCodeAt(0);
	var start = code0 == 0x2B /* + */ || code0 == 0x2D /* - */ ? 1 : 0;

	for (var i = start; i < str.length; ++i)
	{
		var code = str.charCodeAt(i);
		if (code < 0x30 || 0x39 < code)
		{
			return $elm$core$Maybe$Nothing;
		}
		total = 10 * total + code - 0x30;
	}

	return i == start
		? $elm$core$Maybe$Nothing
		: $elm$core$Maybe$Just(code0 == 0x2D ? -total : total);
}


// FLOAT CONVERSIONS

function _String_toFloat(s)
{
	// check if it is a hex, octal, or binary number
	if (s.length === 0 || /[\sxbo]/.test(s))
	{
		return $elm$core$Maybe$Nothing;
	}
	var n = +s;
	// faster isNaN check
	return n === n ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
}

function _String_fromList(chars)
{
	return _List_toArray(chars).join('');
}




function _Char_toCode(char)
{
	var code = char.charCodeAt(0);
	if (0xD800 <= code && code <= 0xDBFF)
	{
		return (code - 0xD800) * 0x400 + char.charCodeAt(1) - 0xDC00 + 0x10000
	}
	return code;
}

function _Char_fromCode(code)
{
	return _Utils_chr(
		(code < 0 || 0x10FFFF < code)
			? '\uFFFD'
			:
		(code <= 0xFFFF)
			? String.fromCharCode(code)
			:
		(code -= 0x10000,
			String.fromCharCode(Math.floor(code / 0x400) + 0xD800, code % 0x400 + 0xDC00)
		)
	);
}

function _Char_toUpper(char)
{
	return _Utils_chr(char.toUpperCase());
}

function _Char_toLower(char)
{
	return _Utils_chr(char.toLowerCase());
}

function _Char_toLocaleUpper(char)
{
	return _Utils_chr(char.toLocaleUpperCase());
}

function _Char_toLocaleLower(char)
{
	return _Utils_chr(char.toLocaleLowerCase());
}



/**_UNUSED/
function _Json_errorToString(error)
{
	return $elm$json$Json$Decode$errorToString(error);
}
//*/


// CORE DECODERS

function _Json_succeed(msg)
{
	return {
		$: 0,
		a: msg
	};
}

function _Json_fail(msg)
{
	return {
		$: 1,
		a: msg
	};
}

function _Json_decodePrim(decoder)
{
	return { $: 2, b: decoder };
}

var _Json_decodeInt = _Json_decodePrim(function(value) {
	return (typeof value !== 'number')
		? _Json_expecting('an INT', value)
		:
	(-2147483647 < value && value < 2147483647 && (value | 0) === value)
		? $elm$core$Result$Ok(value)
		:
	(isFinite(value) && !(value % 1))
		? $elm$core$Result$Ok(value)
		: _Json_expecting('an INT', value);
});

var _Json_decodeBool = _Json_decodePrim(function(value) {
	return (typeof value === 'boolean')
		? $elm$core$Result$Ok(value)
		: _Json_expecting('a BOOL', value);
});

var _Json_decodeFloat = _Json_decodePrim(function(value) {
	return (typeof value === 'number')
		? $elm$core$Result$Ok(value)
		: _Json_expecting('a FLOAT', value);
});

var _Json_decodeValue = _Json_decodePrim(function(value) {
	return $elm$core$Result$Ok(_Json_wrap(value));
});

var _Json_decodeString = _Json_decodePrim(function(value) {
	return (typeof value === 'string')
		? $elm$core$Result$Ok(value)
		: (value instanceof String)
			? $elm$core$Result$Ok(value + '')
			: _Json_expecting('a STRING', value);
});

function _Json_decodeList(decoder) { return { $: 3, b: decoder }; }
function _Json_decodeArray(decoder) { return { $: 4, b: decoder }; }

function _Json_decodeNull(value) { return { $: 5, c: value }; }

var _Json_decodeField = F2(function(field, decoder)
{
	return {
		$: 6,
		d: field,
		b: decoder
	};
});

var _Json_decodeIndex = F2(function(index, decoder)
{
	return {
		$: 7,
		e: index,
		b: decoder
	};
});

function _Json_decodeKeyValuePairs(decoder)
{
	return {
		$: 8,
		b: decoder
	};
}

function _Json_mapMany(f, decoders)
{
	return {
		$: 9,
		f: f,
		g: decoders
	};
}

var _Json_andThen = F2(function(callback, decoder)
{
	return {
		$: 10,
		b: decoder,
		h: callback
	};
});

function _Json_oneOf(decoders)
{
	return {
		$: 11,
		g: decoders
	};
}


// DECODING OBJECTS

var _Json_map1 = F2(function(f, d1)
{
	return _Json_mapMany(f, [d1]);
});

var _Json_map2 = F3(function(f, d1, d2)
{
	return _Json_mapMany(f, [d1, d2]);
});

var _Json_map3 = F4(function(f, d1, d2, d3)
{
	return _Json_mapMany(f, [d1, d2, d3]);
});

var _Json_map4 = F5(function(f, d1, d2, d3, d4)
{
	return _Json_mapMany(f, [d1, d2, d3, d4]);
});

var _Json_map5 = F6(function(f, d1, d2, d3, d4, d5)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5]);
});

var _Json_map6 = F7(function(f, d1, d2, d3, d4, d5, d6)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6]);
});

var _Json_map7 = F8(function(f, d1, d2, d3, d4, d5, d6, d7)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7]);
});

var _Json_map8 = F9(function(f, d1, d2, d3, d4, d5, d6, d7, d8)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7, d8]);
});


// DECODE

var _Json_runOnString = F2(function(decoder, string)
{
	try
	{
		var value = JSON.parse(string);
		return _Json_runHelp(decoder, value);
	}
	catch (e)
	{
		return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, 'This is not valid JSON! ' + e.message, _Json_wrap(string)));
	}
});

var _Json_run = F2(function(decoder, value)
{
	return _Json_runHelp(decoder, _Json_unwrap(value));
});

function _Json_runHelp(decoder, value)
{
	switch (decoder.$)
	{
		case 2:
			return decoder.b(value);

		case 5:
			return (value === null)
				? $elm$core$Result$Ok(decoder.c)
				: _Json_expecting('null', value);

		case 3:
			if (!_Json_isArray(value))
			{
				return _Json_expecting('a LIST', value);
			}
			return _Json_runArrayDecoder(decoder.b, value, _List_fromArray);

		case 4:
			if (!_Json_isArray(value))
			{
				return _Json_expecting('an ARRAY', value);
			}
			return _Json_runArrayDecoder(decoder.b, value, _Json_toElmArray);

		case 6:
			var field = decoder.d;
			if (typeof value !== 'object' || value === null || !(field in value))
			{
				return _Json_expecting('an OBJECT with a field named `' + field + '`', value);
			}
			var result = _Json_runHelp(decoder.b, value[field]);
			return ($elm$core$Result$isOk(result)) ? result : $elm$core$Result$Err(A2($elm$json$Json$Decode$Field, field, result.a));

		case 7:
			var index = decoder.e;
			if (!_Json_isArray(value))
			{
				return _Json_expecting('an ARRAY', value);
			}
			if (index >= value.length)
			{
				return _Json_expecting('a LONGER array. Need index ' + index + ' but only see ' + value.length + ' entries', value);
			}
			var result = _Json_runHelp(decoder.b, value[index]);
			return ($elm$core$Result$isOk(result)) ? result : $elm$core$Result$Err(A2($elm$json$Json$Decode$Index, index, result.a));

		case 8:
			if (typeof value !== 'object' || value === null || _Json_isArray(value))
			{
				return _Json_expecting('an OBJECT', value);
			}

			var keyValuePairs = _List_Nil;
			// TODO test perf of Object.keys and switch when support is good enough
			for (var key in value)
			{
				if (Object.prototype.hasOwnProperty.call(value, key))
				{
					var result = _Json_runHelp(decoder.b, value[key]);
					if (!$elm$core$Result$isOk(result))
					{
						return $elm$core$Result$Err(A2($elm$json$Json$Decode$Field, key, result.a));
					}
					keyValuePairs = _List_Cons(_Utils_Tuple2(key, result.a), keyValuePairs);
				}
			}
			return $elm$core$Result$Ok($elm$core$List$reverse(keyValuePairs));

		case 9:
			var answer = decoder.f;
			var decoders = decoder.g;
			for (var i = 0; i < decoders.length; i++)
			{
				var result = _Json_runHelp(decoders[i], value);
				if (!$elm$core$Result$isOk(result))
				{
					return result;
				}
				answer = answer(result.a);
			}
			return $elm$core$Result$Ok(answer);

		case 10:
			var result = _Json_runHelp(decoder.b, value);
			return (!$elm$core$Result$isOk(result))
				? result
				: _Json_runHelp(decoder.h(result.a), value);

		case 11:
			var errors = _List_Nil;
			for (var temp = decoder.g; temp.b; temp = temp.b) // WHILE_CONS
			{
				var result = _Json_runHelp(temp.a, value);
				if ($elm$core$Result$isOk(result))
				{
					return result;
				}
				errors = _List_Cons(result.a, errors);
			}
			return $elm$core$Result$Err($elm$json$Json$Decode$OneOf($elm$core$List$reverse(errors)));

		case 1:
			return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, decoder.a, _Json_wrap(value)));

		case 0:
			return $elm$core$Result$Ok(decoder.a);
	}
}

function _Json_runArrayDecoder(decoder, value, toElmValue)
{
	var len = value.length;
	var array = new Array(len);
	for (var i = 0; i < len; i++)
	{
		var result = _Json_runHelp(decoder, value[i]);
		if (!$elm$core$Result$isOk(result))
		{
			return $elm$core$Result$Err(A2($elm$json$Json$Decode$Index, i, result.a));
		}
		array[i] = result.a;
	}
	return $elm$core$Result$Ok(toElmValue(array));
}

function _Json_isArray(value)
{
	return Array.isArray(value) || (typeof FileList !== 'undefined' && value instanceof FileList);
}

function _Json_toElmArray(array)
{
	return A2($elm$core$Array$initialize, array.length, function(i) { return array[i]; });
}

function _Json_expecting(type, value)
{
	return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, 'Expecting ' + type, _Json_wrap(value)));
}


// EQUALITY

function _Json_equality(x, y)
{
	if (x === y)
	{
		return true;
	}

	if (x.$ !== y.$)
	{
		return false;
	}

	switch (x.$)
	{
		case 0:
		case 1:
			return x.a === y.a;

		case 2:
			return x.b === y.b;

		case 5:
			return x.c === y.c;

		case 3:
		case 4:
		case 8:
			return _Json_equality(x.b, y.b);

		case 6:
			return x.d === y.d && _Json_equality(x.b, y.b);

		case 7:
			return x.e === y.e && _Json_equality(x.b, y.b);

		case 9:
			return x.f === y.f && _Json_listEquality(x.g, y.g);

		case 10:
			return x.h === y.h && _Json_equality(x.b, y.b);

		case 11:
			return _Json_listEquality(x.g, y.g);
	}
}

function _Json_listEquality(aDecoders, bDecoders)
{
	var len = aDecoders.length;
	if (len !== bDecoders.length)
	{
		return false;
	}
	for (var i = 0; i < len; i++)
	{
		if (!_Json_equality(aDecoders[i], bDecoders[i]))
		{
			return false;
		}
	}
	return true;
}


// ENCODE

var _Json_encode = F2(function(indentLevel, value)
{
	return JSON.stringify(_Json_unwrap(value), null, indentLevel) + '';
});

function _Json_wrap_UNUSED(value) { return { $: 0, a: value }; }
function _Json_unwrap_UNUSED(value) { return value.a; }

function _Json_wrap(value) { return value; }
function _Json_unwrap(value) { return value; }

function _Json_emptyArray() { return []; }
function _Json_emptyObject() { return {}; }

var _Json_addField = F3(function(key, value, object)
{
	var unwrapped = _Json_unwrap(value);
	if (!(key === 'toJSON' && typeof unwrapped === 'function'))
	{
		object[key] = unwrapped;
	}
	return object;
});

function _Json_addEntry(func)
{
	return F2(function(entry, array)
	{
		array.push(_Json_unwrap(func(entry)));
		return array;
	});
}

var _Json_encodeNull = _Json_wrap(null);



// TASKS

function _Scheduler_succeed(value)
{
	return {
		$: 0,
		a: value
	};
}

function _Scheduler_fail(error)
{
	return {
		$: 1,
		a: error
	};
}

function _Scheduler_binding(callback)
{
	return {
		$: 2,
		b: callback,
		c: null
	};
}

var _Scheduler_andThen = F2(function(callback, task)
{
	return {
		$: 3,
		b: callback,
		d: task
	};
});

var _Scheduler_onError = F2(function(callback, task)
{
	return {
		$: 4,
		b: callback,
		d: task
	};
});

function _Scheduler_receive(callback)
{
	return {
		$: 5,
		b: callback
	};
}


// PROCESSES

var _Scheduler_guid = 0;

function _Scheduler_rawSpawn(task)
{
	var proc = {
		$: 0,
		e: _Scheduler_guid++,
		f: task,
		g: null,
		h: []
	};

	_Scheduler_enqueue(proc);

	return proc;
}

function _Scheduler_spawn(task)
{
	return _Scheduler_binding(function(callback) {
		callback(_Scheduler_succeed(_Scheduler_rawSpawn(task)));
	});
}

function _Scheduler_rawSend(proc, msg)
{
	proc.h.push(msg);
	_Scheduler_enqueue(proc);
}

var _Scheduler_send = F2(function(proc, msg)
{
	return _Scheduler_binding(function(callback) {
		_Scheduler_rawSend(proc, msg);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});

function _Scheduler_kill(proc)
{
	return _Scheduler_binding(function(callback) {
		var task = proc.f;
		if (task.$ === 2 && task.c)
		{
			task.c();
		}

		proc.f = null;

		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
}


/* STEP PROCESSES

type alias Process =
  { $ : tag
  , id : unique_id
  , root : Task
  , stack : null | { $: SUCCEED | FAIL, a: callback, b: stack }
  , mailbox : [msg]
  }

*/


var _Scheduler_working = false;
var _Scheduler_queue = [];


function _Scheduler_enqueue(proc)
{
	_Scheduler_queue.push(proc);
	if (_Scheduler_working)
	{
		return;
	}
	_Scheduler_working = true;
	while (proc = _Scheduler_queue.shift())
	{
		_Scheduler_step(proc);
	}
	_Scheduler_working = false;
}


function _Scheduler_step(proc)
{
	while (proc.f)
	{
		var rootTag = proc.f.$;
		if (rootTag === 0 || rootTag === 1)
		{
			while (proc.g && proc.g.$ !== rootTag)
			{
				proc.g = proc.g.i;
			}
			if (!proc.g)
			{
				return;
			}
			proc.f = proc.g.b(proc.f.a);
			proc.g = proc.g.i;
		}
		else if (rootTag === 2)
		{
			proc.f.c = proc.f.b(function(newRoot) {
				proc.f = newRoot;
				_Scheduler_enqueue(proc);
			});
			return;
		}
		else if (rootTag === 5)
		{
			if (proc.h.length === 0)
			{
				return;
			}
			proc.f = proc.f.b(proc.h.shift());
		}
		else // if (rootTag === 3 || rootTag === 4)
		{
			proc.g = {
				$: rootTag === 3 ? 0 : 1,
				b: proc.f.b,
				i: proc.g
			};
			proc.f = proc.f.d;
		}
	}
}



function _Process_sleep(time)
{
	return _Scheduler_binding(function(callback) {
		var id = setTimeout(function() {
			callback(_Scheduler_succeed(_Utils_Tuple0));
		}, time);

		return function() { clearTimeout(id); };
	});
}




// PROGRAMS


var _Platform_worker = F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.dT,
		impl.eC,
		impl.ex,
		function() { return function() {} }
	);
});



// INITIALIZE A PROGRAM


function _Platform_initialize(flagDecoder, args, init, update, subscriptions, stepperBuilder)
{
	var result = A2(_Json_run, flagDecoder, _Json_wrap(args ? args['flags'] : undefined));
	$elm$core$Result$isOk(result) || _Debug_crash(2 /**_UNUSED/, _Json_errorToString(result.a) /**/);
	var managers = {};
	var initPair = init(result.a);
	var model = initPair.a;
	var stepper = stepperBuilder(sendToApp, model);
	var ports = _Platform_setupEffects(managers, sendToApp);

	function sendToApp(msg, viewMetadata)
	{
		var pair = A2(update, msg, model);
		stepper(model = pair.a, viewMetadata);
		_Platform_enqueueEffects(managers, pair.b, subscriptions(model));
	}

	_Platform_enqueueEffects(managers, initPair.b, subscriptions(model));

	return ports ? { ports: ports } : {};
}



// TRACK PRELOADS
//
// This is used by code in elm/browser and elm/http
// to register any HTTP requests that are triggered by init.
//


var _Platform_preload;


function _Platform_registerPreload(url)
{
	_Platform_preload.add(url);
}



// EFFECT MANAGERS


var _Platform_effectManagers = {};


function _Platform_setupEffects(managers, sendToApp)
{
	var ports;

	// setup all necessary effect managers
	for (var key in _Platform_effectManagers)
	{
		var manager = _Platform_effectManagers[key];

		if (manager.a)
		{
			ports = ports || {};
			ports[key] = manager.a(key, sendToApp);
		}

		managers[key] = _Platform_instantiateManager(manager, sendToApp);
	}

	return ports;
}


function _Platform_createManager(init, onEffects, onSelfMsg, cmdMap, subMap)
{
	return {
		b: init,
		c: onEffects,
		d: onSelfMsg,
		e: cmdMap,
		f: subMap
	};
}


function _Platform_instantiateManager(info, sendToApp)
{
	var router = {
		g: sendToApp,
		h: undefined
	};

	var onEffects = info.c;
	var onSelfMsg = info.d;
	var cmdMap = info.e;
	var subMap = info.f;

	function loop(state)
	{
		return A2(_Scheduler_andThen, loop, _Scheduler_receive(function(msg)
		{
			var value = msg.a;

			if (msg.$ === 0)
			{
				return A3(onSelfMsg, router, value, state);
			}

			return cmdMap && subMap
				? A4(onEffects, router, value.i, value.j, state)
				: A3(onEffects, router, cmdMap ? value.i : value.j, state);
		}));
	}

	return router.h = _Scheduler_rawSpawn(A2(_Scheduler_andThen, loop, info.b));
}



// ROUTING


var _Platform_sendToApp = F2(function(router, msg)
{
	return _Scheduler_binding(function(callback)
	{
		router.g(msg);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});


var _Platform_sendToSelf = F2(function(router, msg)
{
	return A2(_Scheduler_send, router.h, {
		$: 0,
		a: msg
	});
});



// BAGS


function _Platform_leaf(home)
{
	return function(value)
	{
		return {
			$: 1,
			k: home,
			l: value
		};
	};
}


function _Platform_batch(list)
{
	return {
		$: 2,
		m: list
	};
}


var _Platform_map = F2(function(tagger, bag)
{
	return {
		$: 3,
		n: tagger,
		o: bag
	}
});



// PIPE BAGS INTO EFFECT MANAGERS
//
// Effects must be queued!
//
// Say your init contains a synchronous command, like Time.now or Time.here
//
//   - This will produce a batch of effects (FX_1)
//   - The synchronous task triggers the subsequent `update` call
//   - This will produce a batch of effects (FX_2)
//
// If we just start dispatching FX_2, subscriptions from FX_2 can be processed
// before subscriptions from FX_1. No good! Earlier versions of this code had
// this problem, leading to these reports:
//
//   https://github.com/elm/core/issues/980
//   https://github.com/elm/core/pull/981
//   https://github.com/elm/compiler/issues/1776
//
// The queue is necessary to avoid ordering issues for synchronous commands.


// Why use true/false here? Why not just check the length of the queue?
// The goal is to detect "are we currently dispatching effects?" If we
// are, we need to bail and let the ongoing while loop handle things.
//
// Now say the queue has 1 element. When we dequeue the final element,
// the queue will be empty, but we are still actively dispatching effects.
// So you could get queue jumping in a really tricky category of cases.
//
var _Platform_effectsQueue = [];
var _Platform_effectsActive = false;


function _Platform_enqueueEffects(managers, cmdBag, subBag)
{
	_Platform_effectsQueue.push({ p: managers, q: cmdBag, r: subBag });

	if (_Platform_effectsActive) return;

	_Platform_effectsActive = true;
	for (var fx; fx = _Platform_effectsQueue.shift(); )
	{
		_Platform_dispatchEffects(fx.p, fx.q, fx.r);
	}
	_Platform_effectsActive = false;
}


function _Platform_dispatchEffects(managers, cmdBag, subBag)
{
	var effectsDict = {};
	_Platform_gatherEffects(true, cmdBag, effectsDict, null);
	_Platform_gatherEffects(false, subBag, effectsDict, null);

	for (var home in managers)
	{
		_Scheduler_rawSend(managers[home], {
			$: 'fx',
			a: effectsDict[home] || { i: _List_Nil, j: _List_Nil }
		});
	}
}


function _Platform_gatherEffects(isCmd, bag, effectsDict, taggers)
{
	switch (bag.$)
	{
		case 1:
			var home = bag.k;
			var effect = _Platform_toEffect(isCmd, home, taggers, bag.l);
			effectsDict[home] = _Platform_insert(isCmd, effect, effectsDict[home]);
			return;

		case 2:
			for (var list = bag.m; list.b; list = list.b) // WHILE_CONS
			{
				_Platform_gatherEffects(isCmd, list.a, effectsDict, taggers);
			}
			return;

		case 3:
			_Platform_gatherEffects(isCmd, bag.o, effectsDict, {
				s: bag.n,
				t: taggers
			});
			return;
	}
}


function _Platform_toEffect(isCmd, home, taggers, value)
{
	function applyTaggers(x)
	{
		for (var temp = taggers; temp; temp = temp.t)
		{
			x = temp.s(x);
		}
		return x;
	}

	var map = isCmd
		? _Platform_effectManagers[home].e
		: _Platform_effectManagers[home].f;

	return A2(map, applyTaggers, value)
}


function _Platform_insert(isCmd, newEffect, effects)
{
	effects = effects || { i: _List_Nil, j: _List_Nil };

	isCmd
		? (effects.i = _List_Cons(newEffect, effects.i))
		: (effects.j = _List_Cons(newEffect, effects.j));

	return effects;
}



// PORTS


function _Platform_checkPortName(name)
{
	if (_Platform_effectManagers[name])
	{
		_Debug_crash(3, name)
	}
}



// OUTGOING PORTS


function _Platform_outgoingPort(name, converter)
{
	_Platform_checkPortName(name);
	_Platform_effectManagers[name] = {
		e: _Platform_outgoingPortMap,
		u: converter,
		a: _Platform_setupOutgoingPort
	};
	return _Platform_leaf(name);
}


var _Platform_outgoingPortMap = F2(function(tagger, value) { return value; });


function _Platform_setupOutgoingPort(name)
{
	var subs = [];
	var converter = _Platform_effectManagers[name].u;

	// CREATE MANAGER

	var init = _Process_sleep(0);

	_Platform_effectManagers[name].b = init;
	_Platform_effectManagers[name].c = F3(function(router, cmdList, state)
	{
		for ( ; cmdList.b; cmdList = cmdList.b) // WHILE_CONS
		{
			// grab a separate reference to subs in case unsubscribe is called
			var currentSubs = subs;
			var value = _Json_unwrap(converter(cmdList.a));
			for (var i = 0; i < currentSubs.length; i++)
			{
				currentSubs[i](value);
			}
		}
		return init;
	});

	// PUBLIC API

	function subscribe(callback)
	{
		subs.push(callback);
	}

	function unsubscribe(callback)
	{
		// copy subs into a new array in case unsubscribe is called within a
		// subscribed callback
		subs = subs.slice();
		var index = subs.indexOf(callback);
		if (index >= 0)
		{
			subs.splice(index, 1);
		}
	}

	return {
		subscribe: subscribe,
		unsubscribe: unsubscribe
	};
}



// INCOMING PORTS


function _Platform_incomingPort(name, converter)
{
	_Platform_checkPortName(name);
	_Platform_effectManagers[name] = {
		f: _Platform_incomingPortMap,
		u: converter,
		a: _Platform_setupIncomingPort
	};
	return _Platform_leaf(name);
}


var _Platform_incomingPortMap = F2(function(tagger, finalTagger)
{
	return function(value)
	{
		return tagger(finalTagger(value));
	};
});


function _Platform_setupIncomingPort(name, sendToApp)
{
	var subs = _List_Nil;
	var converter = _Platform_effectManagers[name].u;

	// CREATE MANAGER

	var init = _Scheduler_succeed(null);

	_Platform_effectManagers[name].b = init;
	_Platform_effectManagers[name].c = F3(function(router, subList, state)
	{
		subs = subList;
		return init;
	});

	// PUBLIC API

	function send(incomingValue)
	{
		var result = A2(_Json_run, converter, _Json_wrap(incomingValue));

		$elm$core$Result$isOk(result) || _Debug_crash(4, name, result.a);

		var value = result.a;
		for (var temp = subs; temp.b; temp = temp.b) // WHILE_CONS
		{
			sendToApp(temp.a(value));
		}
	}

	return { send: send };
}



// EXPORT ELM MODULES
//
// Have DEBUG and PROD versions so that we can (1) give nicer errors in
// debug mode and (2) not pay for the bits needed for that in prod mode.
//


function _Platform_export(exports)
{
	scope['Elm']
		? _Platform_mergeExportsProd(scope['Elm'], exports)
		: scope['Elm'] = exports;
}


function _Platform_mergeExportsProd(obj, exports)
{
	for (var name in exports)
	{
		(name in obj)
			? (name == 'init')
				? _Debug_crash(6)
				: _Platform_mergeExportsProd(obj[name], exports[name])
			: (obj[name] = exports[name]);
	}
}


function _Platform_export_UNUSED(exports)
{
	scope['Elm']
		? _Platform_mergeExportsDebug('Elm', scope['Elm'], exports)
		: scope['Elm'] = exports;
}


function _Platform_mergeExportsDebug(moduleName, obj, exports)
{
	for (var name in exports)
	{
		(name in obj)
			? (name == 'init')
				? _Debug_crash(6, moduleName)
				: _Platform_mergeExportsDebug(moduleName + '.' + name, obj[name], exports[name])
			: (obj[name] = exports[name]);
	}
}




// HELPERS


var _VirtualDom_divertHrefToApp;

var _VirtualDom_doc = typeof document !== 'undefined' ? document : {};


function _VirtualDom_appendChild(parent, child)
{
	parent.appendChild(child);
}

var _VirtualDom_init = F4(function(virtualNode, flagDecoder, debugMetadata, args)
{
	// NOTE: this function needs _Platform_export available to work

	/**/
	var node = args['node'];
	//*/
	/**_UNUSED/
	var node = args && args['node'] ? args['node'] : _Debug_crash(0);
	//*/

	node.parentNode.replaceChild(
		_VirtualDom_render(virtualNode, function() {}),
		node
	);

	return {};
});



// TEXT


function _VirtualDom_text(string)
{
	return {
		$: 0,
		a: string
	};
}



// NODE


var _VirtualDom_nodeNS = F2(function(namespace, tag)
{
	return F2(function(factList, kidList)
	{
		for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
		{
			var kid = kidList.a;
			descendantsCount += (kid.b || 0);
			kids.push(kid);
		}
		descendantsCount += kids.length;

		return {
			$: 1,
			c: tag,
			d: _VirtualDom_organizeFacts(factList),
			e: kids,
			f: namespace,
			b: descendantsCount
		};
	});
});


var _VirtualDom_node = _VirtualDom_nodeNS(undefined);



// KEYED NODE


var _VirtualDom_keyedNodeNS = F2(function(namespace, tag)
{
	return F2(function(factList, kidList)
	{
		for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
		{
			var kid = kidList.a;
			descendantsCount += (kid.b.b || 0);
			kids.push(kid);
		}
		descendantsCount += kids.length;

		return {
			$: 2,
			c: tag,
			d: _VirtualDom_organizeFacts(factList),
			e: kids,
			f: namespace,
			b: descendantsCount
		};
	});
});


var _VirtualDom_keyedNode = _VirtualDom_keyedNodeNS(undefined);



// CUSTOM


function _VirtualDom_custom(factList, model, render, diff)
{
	return {
		$: 3,
		d: _VirtualDom_organizeFacts(factList),
		g: model,
		h: render,
		i: diff
	};
}



// MAP


var _VirtualDom_map = F2(function(tagger, node)
{
	return {
		$: 4,
		j: tagger,
		k: node,
		b: 1 + (node.b || 0)
	};
});



// LAZY


function _VirtualDom_thunk(refs, thunk)
{
	return {
		$: 5,
		l: refs,
		m: thunk,
		k: undefined
	};
}

var _VirtualDom_lazy = F2(function(func, a)
{
	return _VirtualDom_thunk([func, a], function() {
		return func(a);
	});
});

var _VirtualDom_lazy2 = F3(function(func, a, b)
{
	return _VirtualDom_thunk([func, a, b], function() {
		return A2(func, a, b);
	});
});

var _VirtualDom_lazy3 = F4(function(func, a, b, c)
{
	return _VirtualDom_thunk([func, a, b, c], function() {
		return A3(func, a, b, c);
	});
});

var _VirtualDom_lazy4 = F5(function(func, a, b, c, d)
{
	return _VirtualDom_thunk([func, a, b, c, d], function() {
		return A4(func, a, b, c, d);
	});
});

var _VirtualDom_lazy5 = F6(function(func, a, b, c, d, e)
{
	return _VirtualDom_thunk([func, a, b, c, d, e], function() {
		return A5(func, a, b, c, d, e);
	});
});

var _VirtualDom_lazy6 = F7(function(func, a, b, c, d, e, f)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f], function() {
		return A6(func, a, b, c, d, e, f);
	});
});

var _VirtualDom_lazy7 = F8(function(func, a, b, c, d, e, f, g)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g], function() {
		return A7(func, a, b, c, d, e, f, g);
	});
});

var _VirtualDom_lazy8 = F9(function(func, a, b, c, d, e, f, g, h)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g, h], function() {
		return A8(func, a, b, c, d, e, f, g, h);
	});
});



// FACTS


var _VirtualDom_on = F2(function(key, handler)
{
	return {
		$: 'a0',
		n: key,
		o: handler
	};
});
var _VirtualDom_style = F2(function(key, value)
{
	return {
		$: 'a1',
		n: key,
		o: value
	};
});
var _VirtualDom_property = F2(function(key, value)
{
	return {
		$: 'a2',
		n: key,
		o: value
	};
});
var _VirtualDom_attribute = F2(function(key, value)
{
	return {
		$: 'a3',
		n: key,
		o: value
	};
});
var _VirtualDom_attributeNS = F3(function(namespace, key, value)
{
	return {
		$: 'a4',
		n: key,
		o: { f: namespace, o: value }
	};
});



// XSS ATTACK VECTOR CHECKS
//
// For some reason, tabs can appear in href protocols and it still works.
// So '\tjava\tSCRIPT:alert("!!!")' and 'javascript:alert("!!!")' are the same
// in practice. That is why _VirtualDom_RE_js and _VirtualDom_RE_js_html look
// so freaky.
//
// Pulling the regular expressions out to the top level gives a slight speed
// boost in small benchmarks (4-10%) but hoisting values to reduce allocation
// can be unpredictable in large programs where JIT may have a harder time with
// functions are not fully self-contained. The benefit is more that the js and
// js_html ones are so weird that I prefer to see them near each other.


var _VirtualDom_RE_script = /^script$/i;
var _VirtualDom_RE_on_formAction = /^(on|formAction$)/i;
var _VirtualDom_RE_js = /^\s*j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:/i;
var _VirtualDom_RE_js_html = /^\s*(j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:|d\s*a\s*t\s*a\s*:\s*t\s*e\s*x\s*t\s*\/\s*h\s*t\s*m\s*l\s*(,|;))/i;


function _VirtualDom_noScript(tag)
{
	return _VirtualDom_RE_script.test(tag) ? 'p' : tag;
}

function _VirtualDom_noOnOrFormAction(key)
{
	return _VirtualDom_RE_on_formAction.test(key) ? 'data-' + key : key;
}

function _VirtualDom_noInnerHtmlOrFormAction(key)
{
	return key == 'innerHTML' || key == 'outerHTML' || key == 'formAction' ? 'data-' + key : key;
}

function _VirtualDom_noJavaScriptUri(value)
{
	return _VirtualDom_RE_js.test(value)
		? /**/''//*//**_UNUSED/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		: value;
}

function _VirtualDom_noJavaScriptOrHtmlUri(value)
{
	return _VirtualDom_RE_js_html.test(value)
		? /**/''//*//**_UNUSED/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		: value;
}

function _VirtualDom_noJavaScriptOrHtmlJson(value)
{
	return (
		(typeof _Json_unwrap(value) === 'string' && _VirtualDom_RE_js_html.test(_Json_unwrap(value)))
		||
		(Array.isArray(_Json_unwrap(value)) && _VirtualDom_RE_js_html.test(String(_Json_unwrap(value))))
	)
		? _Json_wrap(
			/**/''//*//**_UNUSED/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		) : value;
}



// MAP FACTS


var _VirtualDom_mapAttribute = F2(function(func, attr)
{
	return (attr.$ === 'a0')
		? A2(_VirtualDom_on, attr.n, _VirtualDom_mapHandler(func, attr.o))
		: attr;
});

function _VirtualDom_mapHandler(func, handler)
{
	var tag = $elm$virtual_dom$VirtualDom$toHandlerInt(handler);

	// 0 = Normal
	// 1 = MayStopPropagation
	// 2 = MayPreventDefault
	// 3 = Custom

	return {
		$: handler.$,
		a:
			!tag
				? A2($elm$json$Json$Decode$map, func, handler.a)
				:
			A3($elm$json$Json$Decode$map2,
				tag < 3
					? _VirtualDom_mapEventTuple
					: _VirtualDom_mapEventRecord,
				$elm$json$Json$Decode$succeed(func),
				handler.a
			)
	};
}

var _VirtualDom_mapEventTuple = F2(function(func, tuple)
{
	return _Utils_Tuple2(func(tuple.a), tuple.b);
});

var _VirtualDom_mapEventRecord = F2(function(func, record)
{
	return {
		as: func(record.as),
		bZ: record.bZ,
		bV: record.bV
	}
});



// ORGANIZE FACTS


function _VirtualDom_organizeFacts(factList)
{
	for (var facts = {}; factList.b; factList = factList.b) // WHILE_CONS
	{
		var entry = factList.a;

		var tag = entry.$;
		var key = entry.n;
		var value = entry.o;

		if (tag === 'a2')
		{
			(key === 'className')
				? _VirtualDom_addClass(facts, key, _Json_unwrap(value))
				: facts[key] = _Json_unwrap(value);

			continue;
		}

		var subFacts = facts[tag] || (facts[tag] = {});
		(tag === 'a3' && key === 'class')
			? _VirtualDom_addClass(subFacts, key, value)
			: subFacts[key] = value;
	}

	return facts;
}

function _VirtualDom_addClass(object, key, newClass)
{
	var classes = object[key];
	object[key] = classes ? classes + ' ' + newClass : newClass;
}



// RENDER


function _VirtualDom_render(vNode, eventNode)
{
	var tag = vNode.$;

	if (tag === 5)
	{
		return _VirtualDom_render(vNode.k || (vNode.k = vNode.m()), eventNode);
	}

	if (tag === 0)
	{
		return _VirtualDom_doc.createTextNode(vNode.a);
	}

	if (tag === 4)
	{
		var subNode = vNode.k;
		var tagger = vNode.j;

		while (subNode.$ === 4)
		{
			typeof tagger !== 'object'
				? tagger = [tagger, subNode.j]
				: tagger.push(subNode.j);

			subNode = subNode.k;
		}

		var subEventRoot = { j: tagger, p: eventNode };
		var domNode = _VirtualDom_render(subNode, subEventRoot);
		domNode.elm_event_node_ref = subEventRoot;
		return domNode;
	}

	if (tag === 3)
	{
		var domNode = vNode.h(vNode.g);
		_VirtualDom_applyFacts(domNode, eventNode, vNode.d);
		return domNode;
	}

	// at this point `tag` must be 1 or 2

	var domNode = vNode.f
		? _VirtualDom_doc.createElementNS(vNode.f, vNode.c)
		: _VirtualDom_doc.createElement(vNode.c);

	if (_VirtualDom_divertHrefToApp && vNode.c == 'a')
	{
		domNode.addEventListener('click', _VirtualDom_divertHrefToApp(domNode));
	}

	_VirtualDom_applyFacts(domNode, eventNode, vNode.d);

	for (var kids = vNode.e, i = 0; i < kids.length; i++)
	{
		_VirtualDom_appendChild(domNode, _VirtualDom_render(tag === 1 ? kids[i] : kids[i].b, eventNode));
	}

	return domNode;
}



// APPLY FACTS


function _VirtualDom_applyFacts(domNode, eventNode, facts)
{
	for (var key in facts)
	{
		var value = facts[key];

		key === 'a1'
			? _VirtualDom_applyStyles(domNode, value)
			:
		key === 'a0'
			? _VirtualDom_applyEvents(domNode, eventNode, value)
			:
		key === 'a3'
			? _VirtualDom_applyAttrs(domNode, value)
			:
		key === 'a4'
			? _VirtualDom_applyAttrsNS(domNode, value)
			:
		((key !== 'value' && key !== 'checked') || domNode[key] !== value) && (domNode[key] = value);
	}
}



// APPLY STYLES


function _VirtualDom_applyStyles(domNode, styles)
{
	var domNodeStyle = domNode.style;

	for (var key in styles)
	{
		domNodeStyle[key] = styles[key];
	}
}



// APPLY ATTRS


function _VirtualDom_applyAttrs(domNode, attrs)
{
	for (var key in attrs)
	{
		var value = attrs[key];
		typeof value !== 'undefined'
			? domNode.setAttribute(key, value)
			: domNode.removeAttribute(key);
	}
}



// APPLY NAMESPACED ATTRS


function _VirtualDom_applyAttrsNS(domNode, nsAttrs)
{
	for (var key in nsAttrs)
	{
		var pair = nsAttrs[key];
		var namespace = pair.f;
		var value = pair.o;

		typeof value !== 'undefined'
			? domNode.setAttributeNS(namespace, key, value)
			: domNode.removeAttributeNS(namespace, key);
	}
}



// APPLY EVENTS


function _VirtualDom_applyEvents(domNode, eventNode, events)
{
	var allCallbacks = domNode.elmFs || (domNode.elmFs = {});

	for (var key in events)
	{
		var newHandler = events[key];
		var oldCallback = allCallbacks[key];

		if (!newHandler)
		{
			domNode.removeEventListener(key, oldCallback);
			allCallbacks[key] = undefined;
			continue;
		}

		if (oldCallback)
		{
			var oldHandler = oldCallback.q;
			if (oldHandler.$ === newHandler.$)
			{
				oldCallback.q = newHandler;
				continue;
			}
			domNode.removeEventListener(key, oldCallback);
		}

		oldCallback = _VirtualDom_makeCallback(eventNode, newHandler);
		domNode.addEventListener(key, oldCallback,
			_VirtualDom_passiveSupported
			&& { passive: $elm$virtual_dom$VirtualDom$toHandlerInt(newHandler) < 2 }
		);
		allCallbacks[key] = oldCallback;
	}
}



// PASSIVE EVENTS


var _VirtualDom_passiveSupported;

try
{
	window.addEventListener('t', null, Object.defineProperty({}, 'passive', {
		get: function() { _VirtualDom_passiveSupported = true; }
	}));
}
catch(e) {}



// EVENT HANDLERS


function _VirtualDom_makeCallback(eventNode, initialHandler)
{
	function callback(event)
	{
		var handler = callback.q;
		var result = _Json_runHelp(handler.a, event);

		if (!$elm$core$Result$isOk(result))
		{
			return;
		}

		var tag = $elm$virtual_dom$VirtualDom$toHandlerInt(handler);

		// 0 = Normal
		// 1 = MayStopPropagation
		// 2 = MayPreventDefault
		// 3 = Custom

		var value = result.a;
		var message = !tag ? value : tag < 3 ? value.a : value.as;
		var stopPropagation = tag == 1 ? value.b : tag == 3 && value.bZ;
		var currentEventNode = (
			stopPropagation && event.stopPropagation(),
			(tag == 2 ? value.b : tag == 3 && value.bV) && event.preventDefault(),
			eventNode
		);
		var tagger;
		var i;
		while (tagger = currentEventNode.j)
		{
			if (typeof tagger == 'function')
			{
				message = tagger(message);
			}
			else
			{
				for (var i = tagger.length; i--; )
				{
					message = tagger[i](message);
				}
			}
			currentEventNode = currentEventNode.p;
		}
		currentEventNode(message, stopPropagation); // stopPropagation implies isSync
	}

	callback.q = initialHandler;

	return callback;
}

function _VirtualDom_equalEvents(x, y)
{
	return x.$ == y.$ && _Json_equality(x.a, y.a);
}



// DIFF


// TODO: Should we do patches like in iOS?
//
// type Patch
//   = At Int Patch
//   | Batch (List Patch)
//   | Change ...
//
// How could it not be better?
//
function _VirtualDom_diff(x, y)
{
	var patches = [];
	_VirtualDom_diffHelp(x, y, patches, 0);
	return patches;
}


function _VirtualDom_pushPatch(patches, type, index, data)
{
	var patch = {
		$: type,
		r: index,
		s: data,
		t: undefined,
		u: undefined
	};
	patches.push(patch);
	return patch;
}


function _VirtualDom_diffHelp(x, y, patches, index)
{
	if (x === y)
	{
		return;
	}

	var xType = x.$;
	var yType = y.$;

	// Bail if you run into different types of nodes. Implies that the
	// structure has changed significantly and it's not worth a diff.
	if (xType !== yType)
	{
		if (xType === 1 && yType === 2)
		{
			y = _VirtualDom_dekey(y);
			yType = 1;
		}
		else
		{
			_VirtualDom_pushPatch(patches, 0, index, y);
			return;
		}
	}

	// Now we know that both nodes are the same $.
	switch (yType)
	{
		case 5:
			var xRefs = x.l;
			var yRefs = y.l;
			var i = xRefs.length;
			var same = i === yRefs.length;
			while (same && i--)
			{
				same = xRefs[i] === yRefs[i];
			}
			if (same)
			{
				y.k = x.k;
				return;
			}
			y.k = y.m();
			var subPatches = [];
			_VirtualDom_diffHelp(x.k, y.k, subPatches, 0);
			subPatches.length > 0 && _VirtualDom_pushPatch(patches, 1, index, subPatches);
			return;

		case 4:
			// gather nested taggers
			var xTaggers = x.j;
			var yTaggers = y.j;
			var nesting = false;

			var xSubNode = x.k;
			while (xSubNode.$ === 4)
			{
				nesting = true;

				typeof xTaggers !== 'object'
					? xTaggers = [xTaggers, xSubNode.j]
					: xTaggers.push(xSubNode.j);

				xSubNode = xSubNode.k;
			}

			var ySubNode = y.k;
			while (ySubNode.$ === 4)
			{
				nesting = true;

				typeof yTaggers !== 'object'
					? yTaggers = [yTaggers, ySubNode.j]
					: yTaggers.push(ySubNode.j);

				ySubNode = ySubNode.k;
			}

			// Just bail if different numbers of taggers. This implies the
			// structure of the virtual DOM has changed.
			if (nesting && xTaggers.length !== yTaggers.length)
			{
				_VirtualDom_pushPatch(patches, 0, index, y);
				return;
			}

			// check if taggers are "the same"
			if (nesting ? !_VirtualDom_pairwiseRefEqual(xTaggers, yTaggers) : xTaggers !== yTaggers)
			{
				_VirtualDom_pushPatch(patches, 2, index, yTaggers);
			}

			// diff everything below the taggers
			_VirtualDom_diffHelp(xSubNode, ySubNode, patches, index + 1);
			return;

		case 0:
			if (x.a !== y.a)
			{
				_VirtualDom_pushPatch(patches, 3, index, y.a);
			}
			return;

		case 1:
			_VirtualDom_diffNodes(x, y, patches, index, _VirtualDom_diffKids);
			return;

		case 2:
			_VirtualDom_diffNodes(x, y, patches, index, _VirtualDom_diffKeyedKids);
			return;

		case 3:
			if (x.h !== y.h)
			{
				_VirtualDom_pushPatch(patches, 0, index, y);
				return;
			}

			var factsDiff = _VirtualDom_diffFacts(x.d, y.d);
			factsDiff && _VirtualDom_pushPatch(patches, 4, index, factsDiff);

			var patch = y.i(x.g, y.g);
			patch && _VirtualDom_pushPatch(patches, 5, index, patch);

			return;
	}
}

// assumes the incoming arrays are the same length
function _VirtualDom_pairwiseRefEqual(as, bs)
{
	for (var i = 0; i < as.length; i++)
	{
		if (as[i] !== bs[i])
		{
			return false;
		}
	}

	return true;
}

function _VirtualDom_diffNodes(x, y, patches, index, diffKids)
{
	// Bail if obvious indicators have changed. Implies more serious
	// structural changes such that it's not worth it to diff.
	if (x.c !== y.c || x.f !== y.f)
	{
		_VirtualDom_pushPatch(patches, 0, index, y);
		return;
	}

	var factsDiff = _VirtualDom_diffFacts(x.d, y.d);
	factsDiff && _VirtualDom_pushPatch(patches, 4, index, factsDiff);

	diffKids(x, y, patches, index);
}



// DIFF FACTS


// TODO Instead of creating a new diff object, it's possible to just test if
// there *is* a diff. During the actual patch, do the diff again and make the
// modifications directly. This way, there's no new allocations. Worth it?
function _VirtualDom_diffFacts(x, y, category)
{
	var diff;

	// look for changes and removals
	for (var xKey in x)
	{
		if (xKey === 'a1' || xKey === 'a0' || xKey === 'a3' || xKey === 'a4')
		{
			var subDiff = _VirtualDom_diffFacts(x[xKey], y[xKey] || {}, xKey);
			if (subDiff)
			{
				diff = diff || {};
				diff[xKey] = subDiff;
			}
			continue;
		}

		// remove if not in the new facts
		if (!(xKey in y))
		{
			diff = diff || {};
			diff[xKey] =
				!category
					? (typeof x[xKey] === 'string' ? '' : null)
					:
				(category === 'a1')
					? ''
					:
				(category === 'a0' || category === 'a3')
					? undefined
					:
				{ f: x[xKey].f, o: undefined };

			continue;
		}

		var xValue = x[xKey];
		var yValue = y[xKey];

		// reference equal, so don't worry about it
		if (xValue === yValue && xKey !== 'value' && xKey !== 'checked'
			|| category === 'a0' && _VirtualDom_equalEvents(xValue, yValue))
		{
			continue;
		}

		diff = diff || {};
		diff[xKey] = yValue;
	}

	// add new stuff
	for (var yKey in y)
	{
		if (!(yKey in x))
		{
			diff = diff || {};
			diff[yKey] = y[yKey];
		}
	}

	return diff;
}



// DIFF KIDS


function _VirtualDom_diffKids(xParent, yParent, patches, index)
{
	var xKids = xParent.e;
	var yKids = yParent.e;

	var xLen = xKids.length;
	var yLen = yKids.length;

	// FIGURE OUT IF THERE ARE INSERTS OR REMOVALS

	if (xLen > yLen)
	{
		_VirtualDom_pushPatch(patches, 6, index, {
			v: yLen,
			i: xLen - yLen
		});
	}
	else if (xLen < yLen)
	{
		_VirtualDom_pushPatch(patches, 7, index, {
			v: xLen,
			e: yKids
		});
	}

	// PAIRWISE DIFF EVERYTHING ELSE

	for (var minLen = xLen < yLen ? xLen : yLen, i = 0; i < minLen; i++)
	{
		var xKid = xKids[i];
		_VirtualDom_diffHelp(xKid, yKids[i], patches, ++index);
		index += xKid.b || 0;
	}
}



// KEYED DIFF


function _VirtualDom_diffKeyedKids(xParent, yParent, patches, rootIndex)
{
	var localPatches = [];

	var changes = {}; // Dict String Entry
	var inserts = []; // Array { index : Int, entry : Entry }
	// type Entry = { tag : String, vnode : VNode, index : Int, data : _ }

	var xKids = xParent.e;
	var yKids = yParent.e;
	var xLen = xKids.length;
	var yLen = yKids.length;
	var xIndex = 0;
	var yIndex = 0;

	var index = rootIndex;

	while (xIndex < xLen && yIndex < yLen)
	{
		var x = xKids[xIndex];
		var y = yKids[yIndex];

		var xKey = x.a;
		var yKey = y.a;
		var xNode = x.b;
		var yNode = y.b;

		var newMatch = undefined;
		var oldMatch = undefined;

		// check if keys match

		if (xKey === yKey)
		{
			index++;
			_VirtualDom_diffHelp(xNode, yNode, localPatches, index);
			index += xNode.b || 0;

			xIndex++;
			yIndex++;
			continue;
		}

		// look ahead 1 to detect insertions and removals.

		var xNext = xKids[xIndex + 1];
		var yNext = yKids[yIndex + 1];

		if (xNext)
		{
			var xNextKey = xNext.a;
			var xNextNode = xNext.b;
			oldMatch = yKey === xNextKey;
		}

		if (yNext)
		{
			var yNextKey = yNext.a;
			var yNextNode = yNext.b;
			newMatch = xKey === yNextKey;
		}


		// swap x and y
		if (newMatch && oldMatch)
		{
			index++;
			_VirtualDom_diffHelp(xNode, yNextNode, localPatches, index);
			_VirtualDom_insertNode(changes, localPatches, xKey, yNode, yIndex, inserts);
			index += xNode.b || 0;

			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNextNode, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 2;
			continue;
		}

		// insert y
		if (newMatch)
		{
			index++;
			_VirtualDom_insertNode(changes, localPatches, yKey, yNode, yIndex, inserts);
			_VirtualDom_diffHelp(xNode, yNextNode, localPatches, index);
			index += xNode.b || 0;

			xIndex += 1;
			yIndex += 2;
			continue;
		}

		// remove x
		if (oldMatch)
		{
			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNode, index);
			index += xNode.b || 0;

			index++;
			_VirtualDom_diffHelp(xNextNode, yNode, localPatches, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 1;
			continue;
		}

		// remove x, insert y
		if (xNext && xNextKey === yNextKey)
		{
			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNode, index);
			_VirtualDom_insertNode(changes, localPatches, yKey, yNode, yIndex, inserts);
			index += xNode.b || 0;

			index++;
			_VirtualDom_diffHelp(xNextNode, yNextNode, localPatches, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 2;
			continue;
		}

		break;
	}

	// eat up any remaining nodes with removeNode and insertNode

	while (xIndex < xLen)
	{
		index++;
		var x = xKids[xIndex];
		var xNode = x.b;
		_VirtualDom_removeNode(changes, localPatches, x.a, xNode, index);
		index += xNode.b || 0;
		xIndex++;
	}

	while (yIndex < yLen)
	{
		var endInserts = endInserts || [];
		var y = yKids[yIndex];
		_VirtualDom_insertNode(changes, localPatches, y.a, y.b, undefined, endInserts);
		yIndex++;
	}

	if (localPatches.length > 0 || inserts.length > 0 || endInserts)
	{
		_VirtualDom_pushPatch(patches, 8, rootIndex, {
			w: localPatches,
			x: inserts,
			y: endInserts
		});
	}
}



// CHANGES FROM KEYED DIFF


var _VirtualDom_POSTFIX = '_elmW6BL';


function _VirtualDom_insertNode(changes, localPatches, key, vnode, yIndex, inserts)
{
	var entry = changes[key];

	// never seen this key before
	if (!entry)
	{
		entry = {
			c: 0,
			z: vnode,
			r: yIndex,
			s: undefined
		};

		inserts.push({ r: yIndex, A: entry });
		changes[key] = entry;

		return;
	}

	// this key was removed earlier, a match!
	if (entry.c === 1)
	{
		inserts.push({ r: yIndex, A: entry });

		entry.c = 2;
		var subPatches = [];
		_VirtualDom_diffHelp(entry.z, vnode, subPatches, entry.r);
		entry.r = yIndex;
		entry.s.s = {
			w: subPatches,
			A: entry
		};

		return;
	}

	// this key has already been inserted or moved, a duplicate!
	_VirtualDom_insertNode(changes, localPatches, key + _VirtualDom_POSTFIX, vnode, yIndex, inserts);
}


function _VirtualDom_removeNode(changes, localPatches, key, vnode, index)
{
	var entry = changes[key];

	// never seen this key before
	if (!entry)
	{
		var patch = _VirtualDom_pushPatch(localPatches, 9, index, undefined);

		changes[key] = {
			c: 1,
			z: vnode,
			r: index,
			s: patch
		};

		return;
	}

	// this key was inserted earlier, a match!
	if (entry.c === 0)
	{
		entry.c = 2;
		var subPatches = [];
		_VirtualDom_diffHelp(vnode, entry.z, subPatches, index);

		_VirtualDom_pushPatch(localPatches, 9, index, {
			w: subPatches,
			A: entry
		});

		return;
	}

	// this key has already been removed or moved, a duplicate!
	_VirtualDom_removeNode(changes, localPatches, key + _VirtualDom_POSTFIX, vnode, index);
}



// ADD DOM NODES
//
// Each DOM node has an "index" assigned in order of traversal. It is important
// to minimize our crawl over the actual DOM, so these indexes (along with the
// descendantsCount of virtual nodes) let us skip touching entire subtrees of
// the DOM if we know there are no patches there.


function _VirtualDom_addDomNodes(domNode, vNode, patches, eventNode)
{
	_VirtualDom_addDomNodesHelp(domNode, vNode, patches, 0, 0, vNode.b, eventNode);
}


// assumes `patches` is non-empty and indexes increase monotonically.
function _VirtualDom_addDomNodesHelp(domNode, vNode, patches, i, low, high, eventNode)
{
	var patch = patches[i];
	var index = patch.r;

	while (index === low)
	{
		var patchType = patch.$;

		if (patchType === 1)
		{
			_VirtualDom_addDomNodes(domNode, vNode.k, patch.s, eventNode);
		}
		else if (patchType === 8)
		{
			patch.t = domNode;
			patch.u = eventNode;

			var subPatches = patch.s.w;
			if (subPatches.length > 0)
			{
				_VirtualDom_addDomNodesHelp(domNode, vNode, subPatches, 0, low, high, eventNode);
			}
		}
		else if (patchType === 9)
		{
			patch.t = domNode;
			patch.u = eventNode;

			var data = patch.s;
			if (data)
			{
				data.A.s = domNode;
				var subPatches = data.w;
				if (subPatches.length > 0)
				{
					_VirtualDom_addDomNodesHelp(domNode, vNode, subPatches, 0, low, high, eventNode);
				}
			}
		}
		else
		{
			patch.t = domNode;
			patch.u = eventNode;
		}

		i++;

		if (!(patch = patches[i]) || (index = patch.r) > high)
		{
			return i;
		}
	}

	var tag = vNode.$;

	if (tag === 4)
	{
		var subNode = vNode.k;

		while (subNode.$ === 4)
		{
			subNode = subNode.k;
		}

		return _VirtualDom_addDomNodesHelp(domNode, subNode, patches, i, low + 1, high, domNode.elm_event_node_ref);
	}

	// tag must be 1 or 2 at this point

	var vKids = vNode.e;
	var childNodes = domNode.childNodes;
	for (var j = 0; j < vKids.length; j++)
	{
		low++;
		var vKid = tag === 1 ? vKids[j] : vKids[j].b;
		var nextLow = low + (vKid.b || 0);
		if (low <= index && index <= nextLow)
		{
			i = _VirtualDom_addDomNodesHelp(childNodes[j], vKid, patches, i, low, nextLow, eventNode);
			if (!(patch = patches[i]) || (index = patch.r) > high)
			{
				return i;
			}
		}
		low = nextLow;
	}
	return i;
}



// APPLY PATCHES


function _VirtualDom_applyPatches(rootDomNode, oldVirtualNode, patches, eventNode)
{
	if (patches.length === 0)
	{
		return rootDomNode;
	}

	_VirtualDom_addDomNodes(rootDomNode, oldVirtualNode, patches, eventNode);
	return _VirtualDom_applyPatchesHelp(rootDomNode, patches);
}

function _VirtualDom_applyPatchesHelp(rootDomNode, patches)
{
	for (var i = 0; i < patches.length; i++)
	{
		var patch = patches[i];
		var localDomNode = patch.t
		var newNode = _VirtualDom_applyPatch(localDomNode, patch);
		if (localDomNode === rootDomNode)
		{
			rootDomNode = newNode;
		}
	}
	return rootDomNode;
}

function _VirtualDom_applyPatch(domNode, patch)
{
	switch (patch.$)
	{
		case 0:
			return _VirtualDom_applyPatchRedraw(domNode, patch.s, patch.u);

		case 4:
			_VirtualDom_applyFacts(domNode, patch.u, patch.s);
			return domNode;

		case 3:
			domNode.replaceData(0, domNode.length, patch.s);
			return domNode;

		case 1:
			return _VirtualDom_applyPatchesHelp(domNode, patch.s);

		case 2:
			if (domNode.elm_event_node_ref)
			{
				domNode.elm_event_node_ref.j = patch.s;
			}
			else
			{
				domNode.elm_event_node_ref = { j: patch.s, p: patch.u };
			}
			return domNode;

		case 6:
			var data = patch.s;
			for (var i = 0; i < data.i; i++)
			{
				domNode.removeChild(domNode.childNodes[data.v]);
			}
			return domNode;

		case 7:
			var data = patch.s;
			var kids = data.e;
			var i = data.v;
			var theEnd = domNode.childNodes[i];
			for (; i < kids.length; i++)
			{
				domNode.insertBefore(_VirtualDom_render(kids[i], patch.u), theEnd);
			}
			return domNode;

		case 9:
			var data = patch.s;
			if (!data)
			{
				domNode.parentNode.removeChild(domNode);
				return domNode;
			}
			var entry = data.A;
			if (typeof entry.r !== 'undefined')
			{
				domNode.parentNode.removeChild(domNode);
			}
			entry.s = _VirtualDom_applyPatchesHelp(domNode, data.w);
			return domNode;

		case 8:
			return _VirtualDom_applyPatchReorder(domNode, patch);

		case 5:
			return patch.s(domNode);

		default:
			_Debug_crash(10); // 'Ran into an unknown patch!'
	}
}


function _VirtualDom_applyPatchRedraw(domNode, vNode, eventNode)
{
	var parentNode = domNode.parentNode;
	var newNode = _VirtualDom_render(vNode, eventNode);

	if (!newNode.elm_event_node_ref)
	{
		newNode.elm_event_node_ref = domNode.elm_event_node_ref;
	}

	if (parentNode && newNode !== domNode)
	{
		parentNode.replaceChild(newNode, domNode);
	}
	return newNode;
}


function _VirtualDom_applyPatchReorder(domNode, patch)
{
	var data = patch.s;

	// remove end inserts
	var frag = _VirtualDom_applyPatchReorderEndInsertsHelp(data.y, patch);

	// removals
	domNode = _VirtualDom_applyPatchesHelp(domNode, data.w);

	// inserts
	var inserts = data.x;
	for (var i = 0; i < inserts.length; i++)
	{
		var insert = inserts[i];
		var entry = insert.A;
		var node = entry.c === 2
			? entry.s
			: _VirtualDom_render(entry.z, patch.u);
		domNode.insertBefore(node, domNode.childNodes[insert.r]);
	}

	// add end inserts
	if (frag)
	{
		_VirtualDom_appendChild(domNode, frag);
	}

	return domNode;
}


function _VirtualDom_applyPatchReorderEndInsertsHelp(endInserts, patch)
{
	if (!endInserts)
	{
		return;
	}

	var frag = _VirtualDom_doc.createDocumentFragment();
	for (var i = 0; i < endInserts.length; i++)
	{
		var insert = endInserts[i];
		var entry = insert.A;
		_VirtualDom_appendChild(frag, entry.c === 2
			? entry.s
			: _VirtualDom_render(entry.z, patch.u)
		);
	}
	return frag;
}


function _VirtualDom_virtualize(node)
{
	// TEXT NODES

	if (node.nodeType === 3)
	{
		return _VirtualDom_text(node.textContent);
	}


	// WEIRD NODES

	if (node.nodeType !== 1)
	{
		return _VirtualDom_text('');
	}


	// ELEMENT NODES

	var attrList = _List_Nil;
	var attrs = node.attributes;
	for (var i = attrs.length; i--; )
	{
		var attr = attrs[i];
		var name = attr.name;
		var value = attr.value;
		attrList = _List_Cons( A2(_VirtualDom_attribute, name, value), attrList );
	}

	var tag = node.tagName.toLowerCase();
	var kidList = _List_Nil;
	var kids = node.childNodes;

	for (var i = kids.length; i--; )
	{
		kidList = _List_Cons(_VirtualDom_virtualize(kids[i]), kidList);
	}
	return A3(_VirtualDom_node, tag, attrList, kidList);
}

function _VirtualDom_dekey(keyedNode)
{
	var keyedKids = keyedNode.e;
	var len = keyedKids.length;
	var kids = new Array(len);
	for (var i = 0; i < len; i++)
	{
		kids[i] = keyedKids[i].b;
	}

	return {
		$: 1,
		c: keyedNode.c,
		d: keyedNode.d,
		e: kids,
		f: keyedNode.f,
		b: keyedNode.b
	};
}




// ELEMENT


var _Debugger_element;

var _Browser_element = _Debugger_element || F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.dT,
		impl.eC,
		impl.ex,
		function(sendToApp, initialModel) {
			var view = impl.eD;
			/**/
			var domNode = args['node'];
			//*/
			/**_UNUSED/
			var domNode = args && args['node'] ? args['node'] : _Debug_crash(0);
			//*/
			var currNode = _VirtualDom_virtualize(domNode);

			return _Browser_makeAnimator(initialModel, function(model)
			{
				var nextNode = view(model);
				var patches = _VirtualDom_diff(currNode, nextNode);
				domNode = _VirtualDom_applyPatches(domNode, currNode, patches, sendToApp);
				currNode = nextNode;
			});
		}
	);
});



// DOCUMENT


var _Debugger_document;

var _Browser_document = _Debugger_document || F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.dT,
		impl.eC,
		impl.ex,
		function(sendToApp, initialModel) {
			var divertHrefToApp = impl.bW && impl.bW(sendToApp)
			var view = impl.eD;
			var title = _VirtualDom_doc.title;
			var bodyNode = _VirtualDom_doc.body;
			var currNode = _VirtualDom_virtualize(bodyNode);
			return _Browser_makeAnimator(initialModel, function(model)
			{
				_VirtualDom_divertHrefToApp = divertHrefToApp;
				var doc = view(model);
				var nextNode = _VirtualDom_node('body')(_List_Nil)(doc.bh);
				var patches = _VirtualDom_diff(currNode, nextNode);
				bodyNode = _VirtualDom_applyPatches(bodyNode, currNode, patches, sendToApp);
				currNode = nextNode;
				_VirtualDom_divertHrefToApp = 0;
				(title !== doc.c3) && (_VirtualDom_doc.title = title = doc.c3);
			});
		}
	);
});



// ANIMATION


var _Browser_cancelAnimationFrame =
	typeof cancelAnimationFrame !== 'undefined'
		? cancelAnimationFrame
		: function(id) { clearTimeout(id); };

var _Browser_requestAnimationFrame =
	typeof requestAnimationFrame !== 'undefined'
		? requestAnimationFrame
		: function(callback) { return setTimeout(callback, 1000 / 60); };


function _Browser_makeAnimator(model, draw)
{
	draw(model);

	var state = 0;

	function updateIfNeeded()
	{
		state = state === 1
			? 0
			: ( _Browser_requestAnimationFrame(updateIfNeeded), draw(model), 1 );
	}

	return function(nextModel, isSync)
	{
		model = nextModel;

		isSync
			? ( draw(model),
				state === 2 && (state = 1)
				)
			: ( state === 0 && _Browser_requestAnimationFrame(updateIfNeeded),
				state = 2
				);
	};
}



// APPLICATION


function _Browser_application(impl)
{
	var onUrlChange = impl.ee;
	var onUrlRequest = impl.ef;
	var key = function() { key.a(onUrlChange(_Browser_getUrl())); };

	return _Browser_document({
		bW: function(sendToApp)
		{
			key.a = sendToApp;
			_Browser_window.addEventListener('popstate', key);
			_Browser_window.navigator.userAgent.indexOf('Trident') < 0 || _Browser_window.addEventListener('hashchange', key);

			return F2(function(domNode, event)
			{
				if (!event.ctrlKey && !event.metaKey && !event.shiftKey && event.button < 1 && !domNode.target && !domNode.hasAttribute('download'))
				{
					event.preventDefault();
					var href = domNode.href;
					var curr = _Browser_getUrl();
					var next = $elm$url$Url$fromString(href).a;
					sendToApp(onUrlRequest(
						(next
							&& curr.cI === next.cI
							&& curr.bp === next.bp
							&& curr.cE.a === next.cE.a
						)
							? $elm$browser$Browser$Internal(next)
							: $elm$browser$Browser$External(href)
					));
				}
			});
		},
		dT: function(flags)
		{
			return A3(impl.dT, flags, _Browser_getUrl(), key);
		},
		eD: impl.eD,
		eC: impl.eC,
		ex: impl.ex
	});
}

function _Browser_getUrl()
{
	return $elm$url$Url$fromString(_VirtualDom_doc.location.href).a || _Debug_crash(1);
}

var _Browser_go = F2(function(key, n)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		n && history.go(n);
		key();
	}));
});

var _Browser_pushUrl = F2(function(key, url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		history.pushState({}, '', url);
		key();
	}));
});

var _Browser_replaceUrl = F2(function(key, url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		history.replaceState({}, '', url);
		key();
	}));
});



// GLOBAL EVENTS


var _Browser_fakeNode = { addEventListener: function() {}, removeEventListener: function() {} };
var _Browser_doc = typeof document !== 'undefined' ? document : _Browser_fakeNode;
var _Browser_window = typeof window !== 'undefined' ? window : _Browser_fakeNode;

var _Browser_on = F3(function(node, eventName, sendToSelf)
{
	return _Scheduler_spawn(_Scheduler_binding(function(callback)
	{
		function handler(event)	{ _Scheduler_rawSpawn(sendToSelf(event)); }
		node.addEventListener(eventName, handler, _VirtualDom_passiveSupported && { passive: true });
		return function() { node.removeEventListener(eventName, handler); };
	}));
});

var _Browser_decodeEvent = F2(function(decoder, event)
{
	var result = _Json_runHelp(decoder, event);
	return $elm$core$Result$isOk(result) ? $elm$core$Maybe$Just(result.a) : $elm$core$Maybe$Nothing;
});



// PAGE VISIBILITY


function _Browser_visibilityInfo()
{
	return (typeof _VirtualDom_doc.hidden !== 'undefined')
		? { dQ: 'hidden', ds: 'visibilitychange' }
		:
	(typeof _VirtualDom_doc.mozHidden !== 'undefined')
		? { dQ: 'mozHidden', ds: 'mozvisibilitychange' }
		:
	(typeof _VirtualDom_doc.msHidden !== 'undefined')
		? { dQ: 'msHidden', ds: 'msvisibilitychange' }
		:
	(typeof _VirtualDom_doc.webkitHidden !== 'undefined')
		? { dQ: 'webkitHidden', ds: 'webkitvisibilitychange' }
		: { dQ: 'hidden', ds: 'visibilitychange' };
}



// ANIMATION FRAMES


function _Browser_rAF()
{
	return _Scheduler_binding(function(callback)
	{
		var id = _Browser_requestAnimationFrame(function() {
			callback(_Scheduler_succeed(Date.now()));
		});

		return function() {
			_Browser_cancelAnimationFrame(id);
		};
	});
}


function _Browser_now()
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(Date.now()));
	});
}



// DOM STUFF


function _Browser_withNode(id, doStuff)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function() {
			var node = document.getElementById(id);
			callback(node
				? _Scheduler_succeed(doStuff(node))
				: _Scheduler_fail($elm$browser$Browser$Dom$NotFound(id))
			);
		});
	});
}


function _Browser_withWindow(doStuff)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function() {
			callback(_Scheduler_succeed(doStuff()));
		});
	});
}


// FOCUS and BLUR


var _Browser_call = F2(function(functionName, id)
{
	return _Browser_withNode(id, function(node) {
		node[functionName]();
		return _Utils_Tuple0;
	});
});



// WINDOW VIEWPORT


function _Browser_getViewport()
{
	return {
		cQ: _Browser_getScene(),
		eE: {
			dc: _Browser_window.pageXOffset,
			dd: _Browser_window.pageYOffset,
			eH: _Browser_doc.documentElement.clientWidth,
			cl: _Browser_doc.documentElement.clientHeight
		}
	};
}

function _Browser_getScene()
{
	var body = _Browser_doc.body;
	var elem = _Browser_doc.documentElement;
	return {
		eH: Math.max(body.scrollWidth, body.offsetWidth, elem.scrollWidth, elem.offsetWidth, elem.clientWidth),
		cl: Math.max(body.scrollHeight, body.offsetHeight, elem.scrollHeight, elem.offsetHeight, elem.clientHeight)
	};
}

var _Browser_setViewport = F2(function(x, y)
{
	return _Browser_withWindow(function()
	{
		_Browser_window.scroll(x, y);
		return _Utils_Tuple0;
	});
});



// ELEMENT VIEWPORT


function _Browser_getViewportOf(id)
{
	return _Browser_withNode(id, function(node)
	{
		return {
			cQ: {
				eH: node.scrollWidth,
				cl: node.scrollHeight
			},
			eE: {
				dc: node.scrollLeft,
				dd: node.scrollTop,
				eH: node.clientWidth,
				cl: node.clientHeight
			}
		};
	});
}


var _Browser_setViewportOf = F3(function(id, x, y)
{
	return _Browser_withNode(id, function(node)
	{
		node.scrollLeft = x;
		node.scrollTop = y;
		return _Utils_Tuple0;
	});
});



// ELEMENT


function _Browser_getElement(id)
{
	return _Browser_withNode(id, function(node)
	{
		var rect = node.getBoundingClientRect();
		var x = _Browser_window.pageXOffset;
		var y = _Browser_window.pageYOffset;
		return {
			cQ: _Browser_getScene(),
			eE: {
				dc: x,
				dd: y,
				eH: _Browser_doc.documentElement.clientWidth,
				cl: _Browser_doc.documentElement.clientHeight
			},
			dE: {
				dc: x + rect.left,
				dd: y + rect.top,
				eH: rect.width,
				cl: rect.height
			}
		};
	});
}



// LOAD and RELOAD


function _Browser_reload(skipCache)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function(callback)
	{
		_VirtualDom_doc.location.reload(skipCache);
	}));
}

function _Browser_load(url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function(callback)
	{
		try
		{
			_Browser_window.location = url;
		}
		catch(err)
		{
			// Only Firefox can throw a NS_ERROR_MALFORMED_URI exception here.
			// Other browsers reload the page, so let's be consistent about that.
			_VirtualDom_doc.location.reload(false);
		}
	}));
}



var _Bitwise_and = F2(function(a, b)
{
	return a & b;
});

var _Bitwise_or = F2(function(a, b)
{
	return a | b;
});

var _Bitwise_xor = F2(function(a, b)
{
	return a ^ b;
});

function _Bitwise_complement(a)
{
	return ~a;
};

var _Bitwise_shiftLeftBy = F2(function(offset, a)
{
	return a << offset;
});

var _Bitwise_shiftRightBy = F2(function(offset, a)
{
	return a >> offset;
});

var _Bitwise_shiftRightZfBy = F2(function(offset, a)
{
	return a >>> offset;
});



// SEND REQUEST

var _Http_toTask = F3(function(router, toTask, request)
{
	return _Scheduler_binding(function(callback)
	{
		function done(response) {
			callback(toTask(request.bl.a(response)));
		}

		var xhr = new XMLHttpRequest();
		xhr.addEventListener('error', function() { done($elm$http$Http$NetworkError_); });
		xhr.addEventListener('timeout', function() { done($elm$http$Http$Timeout_); });
		xhr.addEventListener('load', function() { done(_Http_toResponse(request.bl.b, xhr)); });
		$elm$core$Maybe$isJust(request.bC) && _Http_track(router, xhr, request.bC.a);

		try {
			xhr.open(request.bt, request.a0, true);
		} catch (e) {
			return done($elm$http$Http$BadUrl_(request.a0));
		}

		_Http_configureRequest(xhr, request);

		request.bh.a && xhr.setRequestHeader('Content-Type', request.bh.a);
		xhr.send(request.bh.b);

		return function() { xhr.c = true; xhr.abort(); };
	});
});


// CONFIGURE

function _Http_configureRequest(xhr, request)
{
	for (var headers = request.bo; headers.b; headers = headers.b) // WHILE_CONS
	{
		xhr.setRequestHeader(headers.a.a, headers.a.b);
	}
	xhr.timeout = request.bB.a || 0;
	xhr.responseType = request.bl.d;
	xhr.withCredentials = request.dj;
}


// RESPONSES

function _Http_toResponse(toBody, xhr)
{
	return A2(
		200 <= xhr.status && xhr.status < 300 ? $elm$http$Http$GoodStatus_ : $elm$http$Http$BadStatus_,
		_Http_toMetadata(xhr),
		toBody(xhr.response)
	);
}


// METADATA

function _Http_toMetadata(xhr)
{
	return {
		a0: xhr.responseURL,
		bY: xhr.status,
		ew: xhr.statusText,
		bo: _Http_parseHeaders(xhr.getAllResponseHeaders())
	};
}


// HEADERS

function _Http_parseHeaders(rawHeaders)
{
	if (!rawHeaders)
	{
		return $elm$core$Dict$empty;
	}

	var headers = $elm$core$Dict$empty;
	var headerPairs = rawHeaders.split('\r\n');
	for (var i = headerPairs.length; i--; )
	{
		var headerPair = headerPairs[i];
		var index = headerPair.indexOf(': ');
		if (index > 0)
		{
			var key = headerPair.substring(0, index);
			var value = headerPair.substring(index + 2);

			headers = A3($elm$core$Dict$update, key, function(oldValue) {
				return $elm$core$Maybe$Just($elm$core$Maybe$isJust(oldValue)
					? value + ', ' + oldValue.a
					: value
				);
			}, headers);
		}
	}
	return headers;
}


// EXPECT

var _Http_expect = F3(function(type, toBody, toValue)
{
	return {
		$: 0,
		d: type,
		b: toBody,
		a: toValue
	};
});

var _Http_mapExpect = F2(function(func, expect)
{
	return {
		$: 0,
		d: expect.d,
		b: expect.b,
		a: function(x) { return func(expect.a(x)); }
	};
});

function _Http_toDataView(arrayBuffer)
{
	return new DataView(arrayBuffer);
}


// BODY and PARTS

var _Http_emptyBody = { $: 0 };
var _Http_pair = F2(function(a, b) { return { $: 0, a: a, b: b }; });

function _Http_toFormData(parts)
{
	for (var formData = new FormData(); parts.b; parts = parts.b) // WHILE_CONS
	{
		var part = parts.a;
		formData.append(part.a, part.b);
	}
	return formData;
}

var _Http_bytesToBlob = F2(function(mime, bytes)
{
	return new Blob([bytes], { type: mime });
});


// PROGRESS

function _Http_track(router, xhr, tracker)
{
	// TODO check out lengthComputable on loadstart event

	xhr.upload.addEventListener('progress', function(event) {
		if (xhr.c) { return; }
		_Scheduler_rawSpawn(A2($elm$core$Platform$sendToSelf, router, _Utils_Tuple2(tracker, $elm$http$Http$Sending({
			et: event.loaded,
			cW: event.total
		}))));
	});
	xhr.addEventListener('progress', function(event) {
		if (xhr.c) { return; }
		_Scheduler_rawSpawn(A2($elm$core$Platform$sendToSelf, router, _Utils_Tuple2(tracker, $elm$http$Http$Receiving({
			el: event.loaded,
			cW: event.lengthComputable ? $elm$core$Maybe$Just(event.total) : $elm$core$Maybe$Nothing
		}))));
	});
}

function _Url_percentEncode(string)
{
	return encodeURIComponent(string);
}

function _Url_percentDecode(string)
{
	try
	{
		return $elm$core$Maybe$Just(decodeURIComponent(string));
	}
	catch (e)
	{
		return $elm$core$Maybe$Nothing;
	}
}


function _Time_now(millisToPosix)
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(millisToPosix(Date.now())));
	});
}

var _Time_setInterval = F2(function(interval, task)
{
	return _Scheduler_binding(function(callback)
	{
		var id = setInterval(function() { _Scheduler_rawSpawn(task); }, interval);
		return function() { clearInterval(id); };
	});
});

function _Time_here()
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(
			A2($elm$time$Time$customZone, -(new Date().getTimezoneOffset()), _List_Nil)
		));
	});
}


function _Time_getZoneName()
{
	return _Scheduler_binding(function(callback)
	{
		try
		{
			var name = $elm$time$Time$Name(Intl.DateTimeFormat().resolvedOptions().timeZone);
		}
		catch (e)
		{
			var name = $elm$time$Time$Offset(new Date().getTimezoneOffset());
		}
		callback(_Scheduler_succeed(name));
	});
}
var $elm$core$Basics$EQ = 1;
var $elm$core$Basics$GT = 2;
var $elm$core$Basics$LT = 0;
var $elm$core$List$cons = _List_cons;
var $elm$core$Dict$foldr = F3(
	function (func, acc, t) {
		foldr:
		while (true) {
			if (t.$ === -2) {
				return acc;
			} else {
				var key = t.b;
				var value = t.c;
				var left = t.d;
				var right = t.e;
				var $temp$func = func,
					$temp$acc = A3(
					func,
					key,
					value,
					A3($elm$core$Dict$foldr, func, acc, right)),
					$temp$t = left;
				func = $temp$func;
				acc = $temp$acc;
				t = $temp$t;
				continue foldr;
			}
		}
	});
var $elm$core$Dict$toList = function (dict) {
	return A3(
		$elm$core$Dict$foldr,
		F3(
			function (key, value, list) {
				return A2(
					$elm$core$List$cons,
					_Utils_Tuple2(key, value),
					list);
			}),
		_List_Nil,
		dict);
};
var $elm$core$Dict$keys = function (dict) {
	return A3(
		$elm$core$Dict$foldr,
		F3(
			function (key, value, keyList) {
				return A2($elm$core$List$cons, key, keyList);
			}),
		_List_Nil,
		dict);
};
var $elm$core$Set$toList = function (_v0) {
	var dict = _v0;
	return $elm$core$Dict$keys(dict);
};
var $elm$core$Elm$JsArray$foldr = _JsArray_foldr;
var $elm$core$Array$foldr = F3(
	function (func, baseCase, _v0) {
		var tree = _v0.c;
		var tail = _v0.d;
		var helper = F2(
			function (node, acc) {
				if (!node.$) {
					var subTree = node.a;
					return A3($elm$core$Elm$JsArray$foldr, helper, acc, subTree);
				} else {
					var values = node.a;
					return A3($elm$core$Elm$JsArray$foldr, func, acc, values);
				}
			});
		return A3(
			$elm$core$Elm$JsArray$foldr,
			helper,
			A3($elm$core$Elm$JsArray$foldr, func, baseCase, tail),
			tree);
	});
var $elm$core$Array$toList = function (array) {
	return A3($elm$core$Array$foldr, $elm$core$List$cons, _List_Nil, array);
};
var $elm$core$Result$Err = function (a) {
	return {$: 1, a: a};
};
var $elm$json$Json$Decode$Failure = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $elm$json$Json$Decode$Field = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$json$Json$Decode$Index = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $elm$core$Result$Ok = function (a) {
	return {$: 0, a: a};
};
var $elm$json$Json$Decode$OneOf = function (a) {
	return {$: 2, a: a};
};
var $elm$core$Basics$False = 1;
var $elm$core$Basics$add = _Basics_add;
var $elm$core$Maybe$Just = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Maybe$Nothing = {$: 1};
var $elm$core$String$all = _String_all;
var $elm$core$Basics$and = _Basics_and;
var $elm$core$Basics$append = _Utils_append;
var $elm$json$Json$Encode$encode = _Json_encode;
var $elm$core$String$fromInt = _String_fromNumber;
var $elm$core$String$join = F2(
	function (sep, chunks) {
		return A2(
			_String_join,
			sep,
			_List_toArray(chunks));
	});
var $elm$core$String$split = F2(
	function (sep, string) {
		return _List_fromArray(
			A2(_String_split, sep, string));
	});
var $elm$json$Json$Decode$indent = function (str) {
	return A2(
		$elm$core$String$join,
		'\n    ',
		A2($elm$core$String$split, '\n', str));
};
var $elm$core$List$foldl = F3(
	function (func, acc, list) {
		foldl:
		while (true) {
			if (!list.b) {
				return acc;
			} else {
				var x = list.a;
				var xs = list.b;
				var $temp$func = func,
					$temp$acc = A2(func, x, acc),
					$temp$list = xs;
				func = $temp$func;
				acc = $temp$acc;
				list = $temp$list;
				continue foldl;
			}
		}
	});
var $elm$core$List$length = function (xs) {
	return A3(
		$elm$core$List$foldl,
		F2(
			function (_v0, i) {
				return i + 1;
			}),
		0,
		xs);
};
var $elm$core$List$map2 = _List_map2;
var $elm$core$Basics$le = _Utils_le;
var $elm$core$Basics$sub = _Basics_sub;
var $elm$core$List$rangeHelp = F3(
	function (lo, hi, list) {
		rangeHelp:
		while (true) {
			if (_Utils_cmp(lo, hi) < 1) {
				var $temp$lo = lo,
					$temp$hi = hi - 1,
					$temp$list = A2($elm$core$List$cons, hi, list);
				lo = $temp$lo;
				hi = $temp$hi;
				list = $temp$list;
				continue rangeHelp;
			} else {
				return list;
			}
		}
	});
var $elm$core$List$range = F2(
	function (lo, hi) {
		return A3($elm$core$List$rangeHelp, lo, hi, _List_Nil);
	});
var $elm$core$List$indexedMap = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$map2,
			f,
			A2(
				$elm$core$List$range,
				0,
				$elm$core$List$length(xs) - 1),
			xs);
	});
var $elm$core$Char$toCode = _Char_toCode;
var $elm$core$Char$isLower = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (97 <= code) && (code <= 122);
};
var $elm$core$Char$isUpper = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (code <= 90) && (65 <= code);
};
var $elm$core$Basics$or = _Basics_or;
var $elm$core$Char$isAlpha = function (_char) {
	return $elm$core$Char$isLower(_char) || $elm$core$Char$isUpper(_char);
};
var $elm$core$Char$isDigit = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (code <= 57) && (48 <= code);
};
var $elm$core$Char$isAlphaNum = function (_char) {
	return $elm$core$Char$isLower(_char) || ($elm$core$Char$isUpper(_char) || $elm$core$Char$isDigit(_char));
};
var $elm$core$List$reverse = function (list) {
	return A3($elm$core$List$foldl, $elm$core$List$cons, _List_Nil, list);
};
var $elm$core$String$uncons = _String_uncons;
var $elm$json$Json$Decode$errorOneOf = F2(
	function (i, error) {
		return '\n\n(' + ($elm$core$String$fromInt(i + 1) + (') ' + $elm$json$Json$Decode$indent(
			$elm$json$Json$Decode$errorToString(error))));
	});
var $elm$json$Json$Decode$errorToString = function (error) {
	return A2($elm$json$Json$Decode$errorToStringHelp, error, _List_Nil);
};
var $elm$json$Json$Decode$errorToStringHelp = F2(
	function (error, context) {
		errorToStringHelp:
		while (true) {
			switch (error.$) {
				case 0:
					var f = error.a;
					var err = error.b;
					var isSimple = function () {
						var _v1 = $elm$core$String$uncons(f);
						if (_v1.$ === 1) {
							return false;
						} else {
							var _v2 = _v1.a;
							var _char = _v2.a;
							var rest = _v2.b;
							return $elm$core$Char$isAlpha(_char) && A2($elm$core$String$all, $elm$core$Char$isAlphaNum, rest);
						}
					}();
					var fieldName = isSimple ? ('.' + f) : ('[\'' + (f + '\']'));
					var $temp$error = err,
						$temp$context = A2($elm$core$List$cons, fieldName, context);
					error = $temp$error;
					context = $temp$context;
					continue errorToStringHelp;
				case 1:
					var i = error.a;
					var err = error.b;
					var indexName = '[' + ($elm$core$String$fromInt(i) + ']');
					var $temp$error = err,
						$temp$context = A2($elm$core$List$cons, indexName, context);
					error = $temp$error;
					context = $temp$context;
					continue errorToStringHelp;
				case 2:
					var errors = error.a;
					if (!errors.b) {
						return 'Ran into a Json.Decode.oneOf with no possibilities' + function () {
							if (!context.b) {
								return '!';
							} else {
								return ' at json' + A2(
									$elm$core$String$join,
									'',
									$elm$core$List$reverse(context));
							}
						}();
					} else {
						if (!errors.b.b) {
							var err = errors.a;
							var $temp$error = err,
								$temp$context = context;
							error = $temp$error;
							context = $temp$context;
							continue errorToStringHelp;
						} else {
							var starter = function () {
								if (!context.b) {
									return 'Json.Decode.oneOf';
								} else {
									return 'The Json.Decode.oneOf at json' + A2(
										$elm$core$String$join,
										'',
										$elm$core$List$reverse(context));
								}
							}();
							var introduction = starter + (' failed in the following ' + ($elm$core$String$fromInt(
								$elm$core$List$length(errors)) + ' ways:'));
							return A2(
								$elm$core$String$join,
								'\n\n',
								A2(
									$elm$core$List$cons,
									introduction,
									A2($elm$core$List$indexedMap, $elm$json$Json$Decode$errorOneOf, errors)));
						}
					}
				default:
					var msg = error.a;
					var json = error.b;
					var introduction = function () {
						if (!context.b) {
							return 'Problem with the given value:\n\n';
						} else {
							return 'Problem with the value at json' + (A2(
								$elm$core$String$join,
								'',
								$elm$core$List$reverse(context)) + ':\n\n    ');
						}
					}();
					return introduction + ($elm$json$Json$Decode$indent(
						A2($elm$json$Json$Encode$encode, 4, json)) + ('\n\n' + msg));
			}
		}
	});
var $elm$core$Array$branchFactor = 32;
var $elm$core$Array$Array_elm_builtin = F4(
	function (a, b, c, d) {
		return {$: 0, a: a, b: b, c: c, d: d};
	});
var $elm$core$Elm$JsArray$empty = _JsArray_empty;
var $elm$core$Basics$ceiling = _Basics_ceiling;
var $elm$core$Basics$fdiv = _Basics_fdiv;
var $elm$core$Basics$logBase = F2(
	function (base, number) {
		return _Basics_log(number) / _Basics_log(base);
	});
var $elm$core$Basics$toFloat = _Basics_toFloat;
var $elm$core$Array$shiftStep = $elm$core$Basics$ceiling(
	A2($elm$core$Basics$logBase, 2, $elm$core$Array$branchFactor));
var $elm$core$Array$empty = A4($elm$core$Array$Array_elm_builtin, 0, $elm$core$Array$shiftStep, $elm$core$Elm$JsArray$empty, $elm$core$Elm$JsArray$empty);
var $elm$core$Elm$JsArray$initialize = _JsArray_initialize;
var $elm$core$Array$Leaf = function (a) {
	return {$: 1, a: a};
};
var $elm$core$Basics$apL = F2(
	function (f, x) {
		return f(x);
	});
var $elm$core$Basics$apR = F2(
	function (x, f) {
		return f(x);
	});
var $elm$core$Basics$eq = _Utils_equal;
var $elm$core$Basics$floor = _Basics_floor;
var $elm$core$Elm$JsArray$length = _JsArray_length;
var $elm$core$Basics$gt = _Utils_gt;
var $elm$core$Basics$max = F2(
	function (x, y) {
		return (_Utils_cmp(x, y) > 0) ? x : y;
	});
var $elm$core$Basics$mul = _Basics_mul;
var $elm$core$Array$SubTree = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Elm$JsArray$initializeFromList = _JsArray_initializeFromList;
var $elm$core$Array$compressNodes = F2(
	function (nodes, acc) {
		compressNodes:
		while (true) {
			var _v0 = A2($elm$core$Elm$JsArray$initializeFromList, $elm$core$Array$branchFactor, nodes);
			var node = _v0.a;
			var remainingNodes = _v0.b;
			var newAcc = A2(
				$elm$core$List$cons,
				$elm$core$Array$SubTree(node),
				acc);
			if (!remainingNodes.b) {
				return $elm$core$List$reverse(newAcc);
			} else {
				var $temp$nodes = remainingNodes,
					$temp$acc = newAcc;
				nodes = $temp$nodes;
				acc = $temp$acc;
				continue compressNodes;
			}
		}
	});
var $elm$core$Tuple$first = function (_v0) {
	var x = _v0.a;
	return x;
};
var $elm$core$Array$treeFromBuilder = F2(
	function (nodeList, nodeListSize) {
		treeFromBuilder:
		while (true) {
			var newNodeSize = $elm$core$Basics$ceiling(nodeListSize / $elm$core$Array$branchFactor);
			if (newNodeSize === 1) {
				return A2($elm$core$Elm$JsArray$initializeFromList, $elm$core$Array$branchFactor, nodeList).a;
			} else {
				var $temp$nodeList = A2($elm$core$Array$compressNodes, nodeList, _List_Nil),
					$temp$nodeListSize = newNodeSize;
				nodeList = $temp$nodeList;
				nodeListSize = $temp$nodeListSize;
				continue treeFromBuilder;
			}
		}
	});
var $elm$core$Array$builderToArray = F2(
	function (reverseNodeList, builder) {
		if (!builder.s) {
			return A4(
				$elm$core$Array$Array_elm_builtin,
				$elm$core$Elm$JsArray$length(builder.v),
				$elm$core$Array$shiftStep,
				$elm$core$Elm$JsArray$empty,
				builder.v);
		} else {
			var treeLen = builder.s * $elm$core$Array$branchFactor;
			var depth = $elm$core$Basics$floor(
				A2($elm$core$Basics$logBase, $elm$core$Array$branchFactor, treeLen - 1));
			var correctNodeList = reverseNodeList ? $elm$core$List$reverse(builder.y) : builder.y;
			var tree = A2($elm$core$Array$treeFromBuilder, correctNodeList, builder.s);
			return A4(
				$elm$core$Array$Array_elm_builtin,
				$elm$core$Elm$JsArray$length(builder.v) + treeLen,
				A2($elm$core$Basics$max, 5, depth * $elm$core$Array$shiftStep),
				tree,
				builder.v);
		}
	});
var $elm$core$Basics$idiv = _Basics_idiv;
var $elm$core$Basics$lt = _Utils_lt;
var $elm$core$Array$initializeHelp = F5(
	function (fn, fromIndex, len, nodeList, tail) {
		initializeHelp:
		while (true) {
			if (fromIndex < 0) {
				return A2(
					$elm$core$Array$builderToArray,
					false,
					{y: nodeList, s: (len / $elm$core$Array$branchFactor) | 0, v: tail});
			} else {
				var leaf = $elm$core$Array$Leaf(
					A3($elm$core$Elm$JsArray$initialize, $elm$core$Array$branchFactor, fromIndex, fn));
				var $temp$fn = fn,
					$temp$fromIndex = fromIndex - $elm$core$Array$branchFactor,
					$temp$len = len,
					$temp$nodeList = A2($elm$core$List$cons, leaf, nodeList),
					$temp$tail = tail;
				fn = $temp$fn;
				fromIndex = $temp$fromIndex;
				len = $temp$len;
				nodeList = $temp$nodeList;
				tail = $temp$tail;
				continue initializeHelp;
			}
		}
	});
var $elm$core$Basics$remainderBy = _Basics_remainderBy;
var $elm$core$Array$initialize = F2(
	function (len, fn) {
		if (len <= 0) {
			return $elm$core$Array$empty;
		} else {
			var tailLen = len % $elm$core$Array$branchFactor;
			var tail = A3($elm$core$Elm$JsArray$initialize, tailLen, len - tailLen, fn);
			var initialFromIndex = (len - tailLen) - $elm$core$Array$branchFactor;
			return A5($elm$core$Array$initializeHelp, fn, initialFromIndex, len, _List_Nil, tail);
		}
	});
var $elm$core$Basics$True = 0;
var $elm$core$Result$isOk = function (result) {
	if (!result.$) {
		return true;
	} else {
		return false;
	}
};
var $elm$json$Json$Decode$map = _Json_map1;
var $elm$json$Json$Decode$map2 = _Json_map2;
var $elm$json$Json$Decode$succeed = _Json_succeed;
var $elm$virtual_dom$VirtualDom$toHandlerInt = function (handler) {
	switch (handler.$) {
		case 0:
			return 0;
		case 1:
			return 1;
		case 2:
			return 2;
		default:
			return 3;
	}
};
var $elm$browser$Browser$External = function (a) {
	return {$: 1, a: a};
};
var $elm$browser$Browser$Internal = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Basics$identity = function (x) {
	return x;
};
var $elm$browser$Browser$Dom$NotFound = $elm$core$Basics$identity;
var $elm$url$Url$Http = 0;
var $elm$url$Url$Https = 1;
var $elm$url$Url$Url = F6(
	function (protocol, host, port_, path, query, fragment) {
		return {ch: fragment, bp: host, bu: path, cE: port_, cI: protocol, cJ: query};
	});
var $elm$core$String$contains = _String_contains;
var $elm$core$String$length = _String_length;
var $elm$core$String$slice = _String_slice;
var $elm$core$String$dropLeft = F2(
	function (n, string) {
		return (n < 1) ? string : A3(
			$elm$core$String$slice,
			n,
			$elm$core$String$length(string),
			string);
	});
var $elm$core$String$indexes = _String_indexes;
var $elm$core$String$isEmpty = function (string) {
	return string === '';
};
var $elm$core$String$left = F2(
	function (n, string) {
		return (n < 1) ? '' : A3($elm$core$String$slice, 0, n, string);
	});
var $elm$core$String$toInt = _String_toInt;
var $elm$url$Url$chompBeforePath = F5(
	function (protocol, path, params, frag, str) {
		if ($elm$core$String$isEmpty(str) || A2($elm$core$String$contains, '@', str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, ':', str);
			if (!_v0.b) {
				return $elm$core$Maybe$Just(
					A6($elm$url$Url$Url, protocol, str, $elm$core$Maybe$Nothing, path, params, frag));
			} else {
				if (!_v0.b.b) {
					var i = _v0.a;
					var _v1 = $elm$core$String$toInt(
						A2($elm$core$String$dropLeft, i + 1, str));
					if (_v1.$ === 1) {
						return $elm$core$Maybe$Nothing;
					} else {
						var port_ = _v1;
						return $elm$core$Maybe$Just(
							A6(
								$elm$url$Url$Url,
								protocol,
								A2($elm$core$String$left, i, str),
								port_,
								path,
								params,
								frag));
					}
				} else {
					return $elm$core$Maybe$Nothing;
				}
			}
		}
	});
var $elm$url$Url$chompBeforeQuery = F4(
	function (protocol, params, frag, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '/', str);
			if (!_v0.b) {
				return A5($elm$url$Url$chompBeforePath, protocol, '/', params, frag, str);
			} else {
				var i = _v0.a;
				return A5(
					$elm$url$Url$chompBeforePath,
					protocol,
					A2($elm$core$String$dropLeft, i, str),
					params,
					frag,
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$url$Url$chompBeforeFragment = F3(
	function (protocol, frag, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '?', str);
			if (!_v0.b) {
				return A4($elm$url$Url$chompBeforeQuery, protocol, $elm$core$Maybe$Nothing, frag, str);
			} else {
				var i = _v0.a;
				return A4(
					$elm$url$Url$chompBeforeQuery,
					protocol,
					$elm$core$Maybe$Just(
						A2($elm$core$String$dropLeft, i + 1, str)),
					frag,
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$url$Url$chompAfterProtocol = F2(
	function (protocol, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '#', str);
			if (!_v0.b) {
				return A3($elm$url$Url$chompBeforeFragment, protocol, $elm$core$Maybe$Nothing, str);
			} else {
				var i = _v0.a;
				return A3(
					$elm$url$Url$chompBeforeFragment,
					protocol,
					$elm$core$Maybe$Just(
						A2($elm$core$String$dropLeft, i + 1, str)),
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$core$String$startsWith = _String_startsWith;
var $elm$url$Url$fromString = function (str) {
	return A2($elm$core$String$startsWith, 'http://', str) ? A2(
		$elm$url$Url$chompAfterProtocol,
		0,
		A2($elm$core$String$dropLeft, 7, str)) : (A2($elm$core$String$startsWith, 'https://', str) ? A2(
		$elm$url$Url$chompAfterProtocol,
		1,
		A2($elm$core$String$dropLeft, 8, str)) : $elm$core$Maybe$Nothing);
};
var $elm$core$Basics$never = function (_v0) {
	never:
	while (true) {
		var nvr = _v0;
		var $temp$_v0 = nvr;
		_v0 = $temp$_v0;
		continue never;
	}
};
var $elm$core$Task$Perform = $elm$core$Basics$identity;
var $elm$core$Task$succeed = _Scheduler_succeed;
var $elm$core$Task$init = $elm$core$Task$succeed(0);
var $elm$core$List$foldrHelper = F4(
	function (fn, acc, ctr, ls) {
		if (!ls.b) {
			return acc;
		} else {
			var a = ls.a;
			var r1 = ls.b;
			if (!r1.b) {
				return A2(fn, a, acc);
			} else {
				var b = r1.a;
				var r2 = r1.b;
				if (!r2.b) {
					return A2(
						fn,
						a,
						A2(fn, b, acc));
				} else {
					var c = r2.a;
					var r3 = r2.b;
					if (!r3.b) {
						return A2(
							fn,
							a,
							A2(
								fn,
								b,
								A2(fn, c, acc)));
					} else {
						var d = r3.a;
						var r4 = r3.b;
						var res = (ctr > 500) ? A3(
							$elm$core$List$foldl,
							fn,
							acc,
							$elm$core$List$reverse(r4)) : A4($elm$core$List$foldrHelper, fn, acc, ctr + 1, r4);
						return A2(
							fn,
							a,
							A2(
								fn,
								b,
								A2(
									fn,
									c,
									A2(fn, d, res))));
					}
				}
			}
		}
	});
var $elm$core$List$foldr = F3(
	function (fn, acc, ls) {
		return A4($elm$core$List$foldrHelper, fn, acc, 0, ls);
	});
var $elm$core$List$map = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$foldr,
			F2(
				function (x, acc) {
					return A2(
						$elm$core$List$cons,
						f(x),
						acc);
				}),
			_List_Nil,
			xs);
	});
var $elm$core$Task$andThen = _Scheduler_andThen;
var $elm$core$Task$map = F2(
	function (func, taskA) {
		return A2(
			$elm$core$Task$andThen,
			function (a) {
				return $elm$core$Task$succeed(
					func(a));
			},
			taskA);
	});
var $elm$core$Task$map2 = F3(
	function (func, taskA, taskB) {
		return A2(
			$elm$core$Task$andThen,
			function (a) {
				return A2(
					$elm$core$Task$andThen,
					function (b) {
						return $elm$core$Task$succeed(
							A2(func, a, b));
					},
					taskB);
			},
			taskA);
	});
var $elm$core$Task$sequence = function (tasks) {
	return A3(
		$elm$core$List$foldr,
		$elm$core$Task$map2($elm$core$List$cons),
		$elm$core$Task$succeed(_List_Nil),
		tasks);
};
var $elm$core$Platform$sendToApp = _Platform_sendToApp;
var $elm$core$Task$spawnCmd = F2(
	function (router, _v0) {
		var task = _v0;
		return _Scheduler_spawn(
			A2(
				$elm$core$Task$andThen,
				$elm$core$Platform$sendToApp(router),
				task));
	});
var $elm$core$Task$onEffects = F3(
	function (router, commands, state) {
		return A2(
			$elm$core$Task$map,
			function (_v0) {
				return 0;
			},
			$elm$core$Task$sequence(
				A2(
					$elm$core$List$map,
					$elm$core$Task$spawnCmd(router),
					commands)));
	});
var $elm$core$Task$onSelfMsg = F3(
	function (_v0, _v1, _v2) {
		return $elm$core$Task$succeed(0);
	});
var $elm$core$Task$cmdMap = F2(
	function (tagger, _v0) {
		var task = _v0;
		return A2($elm$core$Task$map, tagger, task);
	});
_Platform_effectManagers['Task'] = _Platform_createManager($elm$core$Task$init, $elm$core$Task$onEffects, $elm$core$Task$onSelfMsg, $elm$core$Task$cmdMap);
var $elm$core$Task$command = _Platform_leaf('Task');
var $elm$core$Task$perform = F2(
	function (toMessage, task) {
		return $elm$core$Task$command(
			A2($elm$core$Task$map, toMessage, task));
	});
var $elm$browser$Browser$element = _Browser_element;
var $author$project$Main$Broken = function (a) {
	return {$: 1, a: a};
};
var $author$project$Main$Running = function (a) {
	return {$: 0, a: a};
};
var $elm$json$Json$Decode$decodeValue = _Json_run;
var $author$project$Api$Computer = F2(
	function (name, link) {
		return {d$: link, aH: name};
	});
var $author$project$Api$Dest = F4(
	function (terminal, name, machine, space) {
		return {bP: machine, aH: name, cY: space, a$: terminal};
	});
var $author$project$Machine$Flags = F8(
	function (server, me, talkBack, dest, draft, computers, demo, app) {
		return {dl: app, dw: computers, a8: demo, cc: dest, Y: draft, aW: me, ag: server, z: talkBack};
	});
var $author$project$Api$Server = F2(
	function (base, key) {
		return {b3: base, cn: key};
	});
var $elm$core$Maybe$andThen = F2(
	function (callback, maybeValue) {
		if (!maybeValue.$) {
			var value = maybeValue.a;
			return callback(value);
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $elm$json$Json$Decode$bool = _Json_decodeBool;
var $elm$json$Json$Decode$field = _Json_decodeField;
var $elm$json$Json$Decode$int = _Json_decodeInt;
var $elm$core$Maybe$map2 = F3(
	function (func, ma, mb) {
		if (ma.$ === 1) {
			return $elm$core$Maybe$Nothing;
		} else {
			var a = ma.a;
			if (mb.$ === 1) {
				return $elm$core$Maybe$Nothing;
			} else {
				var b = mb.a;
				return $elm$core$Maybe$Just(
					A2(func, a, b));
			}
		}
	});
var $elm$json$Json$Decode$oneOf = _Json_oneOf;
var $elm$time$Time$Zone = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$time$Time$customZone = $elm$time$Time$Zone;
var $elm$time$Time$Posix = $elm$core$Basics$identity;
var $elm$time$Time$millisToPosix = $elm$core$Basics$identity;
var $elm$core$Basics$modBy = _Basics_modBy;
var $elm$core$Basics$neq = _Utils_notEqual;
var $elm$core$String$cons = _String_cons;
var $elm$core$String$fromChar = function (_char) {
	return A2($elm$core$String$cons, _char, '');
};
var $elm$core$Bitwise$and = _Bitwise_and;
var $elm$core$Bitwise$shiftRightBy = _Bitwise_shiftRightBy;
var $elm$core$String$repeatHelp = F3(
	function (n, chunk, result) {
		return (n <= 0) ? result : A3(
			$elm$core$String$repeatHelp,
			n >> 1,
			_Utils_ap(chunk, chunk),
			(!(n & 1)) ? result : _Utils_ap(result, chunk));
	});
var $elm$core$String$repeat = F2(
	function (n, chunk) {
		return A3($elm$core$String$repeatHelp, n, chunk, '');
	});
var $elm$core$String$padLeft = F3(
	function (n, _char, string) {
		return _Utils_ap(
			A2(
				$elm$core$String$repeat,
				n - $elm$core$String$length(string),
				$elm$core$String$fromChar(_char)),
			string);
	});
var $elm$time$Time$flooredDiv = F2(
	function (numerator, denominator) {
		return $elm$core$Basics$floor(numerator / denominator);
	});
var $elm$time$Time$posixToMillis = function (_v0) {
	var millis = _v0;
	return millis;
};
var $elm$time$Time$toAdjustedMinutesHelp = F3(
	function (defaultOffset, posixMinutes, eras) {
		toAdjustedMinutesHelp:
		while (true) {
			if (!eras.b) {
				return posixMinutes + defaultOffset;
			} else {
				var era = eras.a;
				var olderEras = eras.b;
				if (_Utils_cmp(era.az, posixMinutes) < 0) {
					return posixMinutes + era.cz;
				} else {
					var $temp$defaultOffset = defaultOffset,
						$temp$posixMinutes = posixMinutes,
						$temp$eras = olderEras;
					defaultOffset = $temp$defaultOffset;
					posixMinutes = $temp$posixMinutes;
					eras = $temp$eras;
					continue toAdjustedMinutesHelp;
				}
			}
		}
	});
var $elm$time$Time$toAdjustedMinutes = F2(
	function (_v0, time) {
		var defaultOffset = _v0.a;
		var eras = _v0.b;
		return A3(
			$elm$time$Time$toAdjustedMinutesHelp,
			defaultOffset,
			A2(
				$elm$time$Time$flooredDiv,
				$elm$time$Time$posixToMillis(time),
				60000),
			eras);
	});
var $elm$core$Basics$ge = _Utils_ge;
var $elm$core$Basics$negate = function (n) {
	return -n;
};
var $elm$time$Time$toCivil = function (minutes) {
	var rawDay = A2($elm$time$Time$flooredDiv, minutes, 60 * 24) + 719468;
	var era = (((rawDay >= 0) ? rawDay : (rawDay - 146096)) / 146097) | 0;
	var dayOfEra = rawDay - (era * 146097);
	var yearOfEra = ((((dayOfEra - ((dayOfEra / 1460) | 0)) + ((dayOfEra / 36524) | 0)) - ((dayOfEra / 146096) | 0)) / 365) | 0;
	var dayOfYear = dayOfEra - (((365 * yearOfEra) + ((yearOfEra / 4) | 0)) - ((yearOfEra / 100) | 0));
	var mp = (((5 * dayOfYear) + 2) / 153) | 0;
	var month = mp + ((mp < 10) ? 3 : (-9));
	var year = yearOfEra + (era * 400);
	return {
		ca: (dayOfYear - ((((153 * mp) + 2) / 5) | 0)) + 1,
		ct: month,
		de: year + ((month <= 2) ? 1 : 0)
	};
};
var $elm$time$Time$toDay = F2(
	function (zone, time) {
		return $elm$time$Time$toCivil(
			A2($elm$time$Time$toAdjustedMinutes, zone, time)).ca;
	});
var $elm$time$Time$toHour = F2(
	function (zone, time) {
		return A2(
			$elm$core$Basics$modBy,
			24,
			A2(
				$elm$time$Time$flooredDiv,
				A2($elm$time$Time$toAdjustedMinutes, zone, time),
				60));
	});
var $elm$time$Time$toMinute = F2(
	function (zone, time) {
		return A2(
			$elm$core$Basics$modBy,
			60,
			A2($elm$time$Time$toAdjustedMinutes, zone, time));
	});
var $elm$time$Time$Apr = 3;
var $elm$time$Time$Aug = 7;
var $elm$time$Time$Dec = 11;
var $elm$time$Time$Feb = 1;
var $elm$time$Time$Jan = 0;
var $elm$time$Time$Jul = 6;
var $elm$time$Time$Jun = 5;
var $elm$time$Time$Mar = 2;
var $elm$time$Time$May = 4;
var $elm$time$Time$Nov = 10;
var $elm$time$Time$Oct = 9;
var $elm$time$Time$Sep = 8;
var $elm$time$Time$toMonth = F2(
	function (zone, time) {
		var _v0 = $elm$time$Time$toCivil(
			A2($elm$time$Time$toAdjustedMinutes, zone, time)).ct;
		switch (_v0) {
			case 1:
				return 0;
			case 2:
				return 1;
			case 3:
				return 2;
			case 4:
				return 3;
			case 5:
				return 4;
			case 6:
				return 5;
			case 7:
				return 6;
			case 8:
				return 7;
			case 9:
				return 8;
			case 10:
				return 9;
			case 11:
				return 10;
			default:
				return 11;
		}
	});
var $elm$core$Maybe$withDefault = F2(
	function (_default, maybe) {
		if (!maybe.$) {
			var value = maybe.a;
			return value;
		} else {
			return _default;
		}
	});
var $author$project$Machine$screensAt = F2(
	function (offset, version) {
		var zone = A2($elm$time$Time$customZone, offset, _List_Nil);
		var two = function (n) {
			return A3(
				$elm$core$String$padLeft,
				2,
				'0',
				$elm$core$String$fromInt(n));
		};
		var digits = $elm$core$String$fromInt(version);
		var part = F2(
			function (from, to) {
				return A2(
					$elm$core$Maybe$withDefault,
					0,
					$elm$core$String$toInt(
						A3($elm$core$String$slice, from, to, digits)));
			});
		var _v0 = _Utils_Tuple3(
			A2(part, 0, 4),
			A2(part, 4, 6),
			A2(part, 6, 8));
		var y = _v0.a;
		var m = _v0.b;
		var d = _v0.c;
		var days = function () {
			var yy = (m <= 2) ? (y - 1) : y;
			var mp = A2($elm$core$Basics$modBy, 12, m + 9);
			var era = (yy / 400) | 0;
			var yoe = yy - (era * 400);
			var doy = (((((153 * mp) + 2) / 5) | 0) + d) - 1;
			return (((((era * 146097) + (yoe * 365)) + ((yoe / 4) | 0)) - ((yoe / 100) | 0)) + doy) - 719468;
		}();
		var at = $elm$time$Time$millisToPosix(
			((((days * 24) + A2(part, 8, 10)) * 60) + A2(part, 10, 12)) * 60000);
		var month = function () {
			var _v1 = A2($elm$time$Time$toMonth, zone, at);
			switch (_v1) {
				case 0:
					return 'Jan';
				case 1:
					return 'Feb';
				case 2:
					return 'Mar';
				case 3:
					return 'Apr';
				case 4:
					return 'May';
				case 5:
					return 'Jun';
				case 6:
					return 'Jul';
				case 7:
					return 'Aug';
				case 8:
					return 'Sep';
				case 9:
					return 'Oct';
				case 10:
					return 'Nov';
				default:
					return 'Dec';
			}
		}();
		return (($elm$core$String$length(digits) !== 14) || ((m < 1) || (m > 12))) ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(
			month + (' ' + ($elm$core$String$fromInt(
				A2($elm$time$Time$toDay, zone, at)) + (', ' + (two(
				A2($elm$time$Time$toHour, zone, at)) + (':' + two(
				A2($elm$time$Time$toMinute, zone, at))))))));
	});
var $elm$json$Json$Decode$string = _Json_decodeString;
var $author$project$Machine$aboutApp = function () {
	var live = A3(
		$elm$json$Json$Decode$map2,
		F2(
			function (v, isLive) {
				return isLive ? $elm$core$Maybe$Just(v) : $elm$core$Maybe$Nothing;
			}),
		A2($elm$json$Json$Decode$field, 'version', $elm$json$Json$Decode$int),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2($elm$json$Json$Decode$field, 'live', $elm$json$Json$Decode$bool),
					$elm$json$Json$Decode$succeed(false)
				])));
	var screens = A3(
		$elm$json$Json$Decode$map2,
		F2(
			function (bundle, offset) {
				return A2(
					$elm$core$Maybe$andThen,
					$author$project$Machine$screensAt(offset),
					bundle);
			}),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2($elm$json$Json$Decode$field, 'bundle', live),
					$elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing)
				])),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2($elm$json$Json$Decode$field, 'utcOffset', $elm$json$Json$Decode$int),
					$elm$json$Json$Decode$succeed(0)
				])));
	var filled = function (field) {
		return $elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$field,
					field,
					A2(
						$elm$json$Json$Decode$map,
						function (t) {
							return (t === '') ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(t);
						},
						$elm$json$Json$Decode$string)),
					$elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing)
				]));
	};
	var version = A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Maybe$map2(
			F2(
				function (v, b) {
					return 'Version ' + (v + (' (' + (b + ')')));
				})),
		filled('version'),
		filled('build'));
	return A3(
		$elm$json$Json$Decode$map2,
		F2(
			function (v, s) {
				var _v0 = _Utils_Tuple2(v, s);
				if (!_v0.a.$) {
					if (!_v0.b.$) {
						var a = _v0.a.a;
						var b = _v0.b.a;
						return a + (' · screens ' + b);
					} else {
						var a = _v0.a.a;
						var _v1 = _v0.b;
						return a;
					}
				} else {
					if (!_v0.b.$) {
						var _v2 = _v0.a;
						var b = _v0.b.a;
						return 'Screens ' + b;
					} else {
						var _v3 = _v0.a;
						var _v4 = _v0.b;
						return '';
					}
				}
			}),
		version,
		screens);
}();
var $elm$json$Json$Decode$at = F2(
	function (fields, decoder) {
		return A3($elm$core$List$foldr, $elm$json$Json$Decode$field, decoder, fields);
	});
var $elm$core$List$maybeCons = F3(
	function (f, mx, xs) {
		var _v0 = f(mx);
		if (!_v0.$) {
			var x = _v0.a;
			return A2($elm$core$List$cons, x, xs);
		} else {
			return xs;
		}
	});
var $elm$core$List$filterMap = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$foldr,
			$elm$core$List$maybeCons(f),
			_List_Nil,
			xs);
	});
var $elm$json$Json$Decode$list = _Json_decodeList;
var $elm$core$Maybe$map = F2(
	function (f, maybe) {
		if (!maybe.$) {
			var value = maybe.a;
			return $elm$core$Maybe$Just(
				f(value));
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $elm$json$Json$Decode$map3 = _Json_map3;
var $elm$json$Json$Decode$map4 = _Json_map4;
var $elm$json$Json$Decode$map8 = _Json_map8;
var $elm$json$Json$Decode$null = _Json_decodeNull;
var $elm$json$Json$Decode$nullable = function (decoder) {
	return $elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				$elm$json$Json$Decode$null($elm$core$Maybe$Nothing),
				A2($elm$json$Json$Decode$map, $elm$core$Maybe$Just, decoder)
			]));
};
var $author$project$Api$Link = $elm$core$Basics$identity;
var $author$project$Api$parseLink = function (s) {
	var _v0 = $elm$url$Url$fromString(s);
	if (!_v0.$) {
		var u = _v0.a;
		var keyOk = function () {
			var _v1 = u.cJ;
			if (!_v1.$) {
				var q = _v1.a;
				return A2($elm$core$String$startsWith, 'k=', q) && (($elm$core$String$length(q) > 2) && A2(
					$elm$core$String$all,
					function (c) {
						return $elm$core$Char$isAlphaNum(c) || ((c === '-') || (c === '_'));
					},
					A2($elm$core$String$dropLeft, 2, q)));
			} else {
				return false;
			}
		}();
		return ((u.cI === 1) && ((u.bu === '/') && (_Utils_eq(u.ch, $elm$core$Maybe$Nothing) && (keyOk && A2($elm$core$String$contains, '.', u.bp))))) ? $elm$core$Maybe$Just(u) : $elm$core$Maybe$Nothing;
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Api$parseOrigin = function (s) {
	var _v0 = $elm$url$Url$fromString(s);
	if (!_v0.$) {
		var u = _v0.a;
		return (((u.cI === 1) || (u.bp === '127.0.0.1')) && (((u.bu === '') || (u.bu === '/')) && (_Utils_eq(u.cJ, $elm$core$Maybe$Nothing) && (_Utils_eq(u.ch, $elm$core$Maybe$Nothing) && A2($elm$core$String$contains, '.', u.bp))))) ? $elm$core$Maybe$Just(
			_Utils_update(
				u,
				{bu: '/'})) : $elm$core$Maybe$Nothing;
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Api$Terminal = $elm$core$Basics$identity;
var $author$project$Api$terminal = $elm$core$Basics$identity;
var $author$project$Machine$flags = function () {
	var kept = F3(
		function (field, decoder, fallback) {
			return $elm$json$Json$Decode$oneOf(
				_List_fromArray(
					[
						A2(
						$elm$json$Json$Decode$at,
						_List_fromArray(
							['saved', field]),
						decoder),
						$elm$json$Json$Decode$succeed(fallback)
					]));
		});
	var dest = A5(
		$elm$json$Json$Decode$map4,
		$author$project$Api$Dest,
		A2(
			$elm$json$Json$Decode$field,
			'terminal',
			A2($elm$json$Json$Decode$map, $author$project$Api$terminal, $elm$json$Json$Decode$string)),
		A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'machine', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'space', $elm$json$Json$Decode$string));
	var computer = A3(
		$elm$json$Json$Decode$map2,
		F2(
			function (n, l) {
				return A2(
					$elm$core$Maybe$map,
					$author$project$Api$Computer(n),
					l);
			}),
		A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$field,
					'link',
					A2($elm$json$Json$Decode$map, $author$project$Api$parseLink, $elm$json$Json$Decode$string)),
					A2(
					$elm$json$Json$Decode$field,
					'origin',
					A2($elm$json$Json$Decode$map, $author$project$Api$parseOrigin, $elm$json$Json$Decode$string))
				])));
	return A9(
		$elm$json$Json$Decode$map8,
		$author$project$Machine$Flags,
		A2(
			$elm$json$Json$Decode$field,
			'server',
			A3(
				$elm$json$Json$Decode$map2,
				$author$project$Api$Server,
				A2($elm$json$Json$Decode$field, 'base', $elm$json$Json$Decode$string),
				A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string))),
		A2($elm$json$Json$Decode$field, 'me', $elm$json$Json$Decode$string),
		A3(kept, 'talkBack', $elm$json$Json$Decode$bool, true),
		A3(
			kept,
			'dest',
			$elm$json$Json$Decode$nullable(dest),
			$elm$core$Maybe$Nothing),
		A3(kept, 'draft', $elm$json$Json$Decode$string, ''),
		A3(
			kept,
			'computers',
			A2(
				$elm$json$Json$Decode$map,
				$elm$core$List$filterMap($elm$core$Basics$identity),
				$elm$json$Json$Decode$list(computer)),
			_List_Nil),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2($elm$json$Json$Decode$field, 'demo', $elm$json$Json$Decode$bool),
					$elm$json$Json$Decode$succeed(false)
				])),
		A4(
			$elm$json$Json$Decode$map3,
			F3(
				function (scan, here, about) {
					return {df: about, aj: scan, dP: here};
				}),
			$elm$json$Json$Decode$oneOf(
				_List_fromArray(
					[
						A2($elm$json$Json$Decode$field, 'canScan', $elm$json$Json$Decode$bool),
						$elm$json$Json$Decode$succeed(false)
					])),
			$elm$json$Json$Decode$oneOf(
				_List_fromArray(
					[
						A2($elm$json$Json$Decode$field, 'here', $elm$json$Json$Decode$string),
						$elm$json$Json$Decode$succeed('')
					])),
			$author$project$Machine$aboutApp));
}();
var $author$project$Machine$AskHerd = {$: 2};
var $author$project$Machine$AskTalk = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$Machine$Closed = {$: 0};
var $author$project$Machine$Connecting = {$: 0};
var $author$project$Protocol$Follow = function (a) {
	return {$: 19, a: a};
};
var $author$project$Machine$Host = function (a) {
	return {$: 0, a: a};
};
var $author$project$Machine$Idle = {$: 0};
var $author$project$Protocol$Lasso = function (a) {
	return {$: 17, a: a};
};
var $author$project$Machine$NoAgent = {$: 0};
var $author$project$Machine$NoSession = {$: 0};
var $author$project$Machine$NoViewer = {$: 0};
var $author$project$Machine$NoWork = {$: 0};
var $author$project$Machine$NotLoaded = function (a) {
	return {$: 0, a: a};
};
var $author$project$Machine$NotRemoving = {$: 0};
var $author$project$Machine$Quiet = {$: 0};
var $author$project$Machine$Shown = 0;
var $author$project$Machine$Silent = {$: 0};
var $author$project$Machine$Staying = {$: 0};
var $author$project$Machine$TalkBackOff = 1;
var $author$project$Machine$TalkBackOn = 0;
var $author$project$Machine$With = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $elm$core$Dict$RBEmpty_elm_builtin = {$: -2};
var $elm$core$Dict$empty = $elm$core$Dict$RBEmpty_elm_builtin;
var $author$project$Machine$Fixing = function (a) {
	return {$: 3, a: a};
};
var $author$project$Machine$noneHeard = {aD: '', m: _List_Nil};
var $author$project$Machine$fixing = function (draft) {
	return $author$project$Machine$Fixing(
		{Y: draft, c: $author$project$Machine$noneHeard, aT: false, ba: false, _: false, at: 0, ay: ''});
};
var $author$project$Machine$CircleListening = 1;
var $author$project$Machine$CircleReady = 0;
var $author$project$Machine$CircleSending = 2;
var $author$project$Machine$CircleSpeaking = 4;
var $author$project$Machine$CircleWorking = 3;
var $author$project$Machine$circle = function (model) {
	var _v0 = model.a;
	switch (_v0.$) {
		case 1:
			return 1;
		case 2:
			return 2;
		case 4:
			return 2;
		case 3:
			return 0;
		default:
			var _v1 = _Utils_Tuple2(model.c5, model.h);
			if (_v1.a.$ === 1) {
				return 4;
			} else {
				if (_v1.b.$ === 1) {
					var _v2 = _v1.a;
					return 3;
				} else {
					var _v3 = _v1.a;
					return 0;
				}
			}
	}
};
var $elm$core$List$isEmpty = function (xs) {
	if (!xs.b) {
		return true;
	} else {
		return false;
	}
};
var $elm$core$Basics$not = _Basics_not;
var $elm$core$String$trim = _String_trim;
var $author$project$Machine$lasso = function (model) {
	return {
		es: function () {
			var _v0 = model.a;
			switch (_v0.$) {
				case 1:
					return true;
				case 2:
					return true;
				case 3:
					return true;
				default:
					return ($elm$core$String$trim(model.l) !== '') || (!$elm$core$List$isEmpty(model.i));
			}
		}(),
		G: function () {
			var _v1 = $author$project$Machine$circle(model);
			switch (_v1) {
				case 0:
					return 'ready';
				case 1:
					return 'listening';
				case 2:
					return 'sending';
				case 3:
					return 'working';
				default:
					return 'speaking';
			}
		}()
	};
};
var $author$project$Machine$init = function (f) {
	var current = function () {
		var _v1 = f.cc;
		if (!_v1.$) {
			var d = _v1.a;
			return A2(
				$author$project$Machine$With,
				d,
				{
					x: $author$project$Machine$NotLoaded(
						{R: $elm$core$Maybe$Nothing}),
					u: _List_Nil
				});
		} else {
			return $author$project$Machine$NoAgent;
		}
	}();
	return function (_v0) {
		var m = _v0.a;
		var fx = _v0.b;
		return _Utils_Tuple2(
			m,
			_Utils_ap(
				fx,
				_List_fromArray(
					[
						$author$project$Machine$Host(
						$author$project$Protocol$Lasso(
							$author$project$Machine$lasso(m))),
						$author$project$Machine$Host(
						$author$project$Protocol$Follow(true))
					])));
	}(
		_Utils_Tuple2(
			{
				df: f.dl.df,
				W: $elm$core$Dict$empty,
				d: {
					r: true,
					cC: false,
					a_: !_Utils_eq(f.cc, $elm$core$Maybe$Nothing)
				},
				X: false,
				i: _List_Nil,
				a6: 0,
				aj: f.dl.aj,
				dw: f.dw,
				w: $author$project$Machine$Connecting,
				aO: $elm$core$Maybe$Nothing,
				e: current,
				a8: f.a8,
				aP: false,
				a9: false,
				h: $author$project$Machine$Quiet,
				aE: true,
				Z: $author$project$Machine$Staying,
				r: $elm$core$Maybe$Nothing,
				dP: f.dl.dP,
				T: $elm$core$Maybe$Nothing,
				aq: $elm$core$Maybe$Nothing,
				aW: f.aW,
				ab: 1,
				n: $elm$core$Maybe$Nothing,
				o: $elm$core$Dict$empty,
				am: $elm$core$Maybe$Nothing,
				ae: $author$project$Machine$NotRemoving,
				af: false,
				bc: _List_Nil,
				ag: f.ag,
				an: $author$project$Machine$NoSession,
				g: $author$project$Machine$Closed,
				aZ: false,
				bz: false,
				z: f.z ? 0 : 1,
				bD: false,
				a: ($elm$core$String$trim(f.Y) === '') ? $author$project$Machine$Idle : $author$project$Machine$fixing(f.Y),
				l: '',
				aB: $author$project$Machine$NoViewer,
				bF: 0,
				c5: $author$project$Machine$Silent,
				I: $author$project$Machine$NoWork
			},
			A2(
				$elm$core$List$cons,
				$author$project$Machine$AskHerd,
				A2(
					$elm$core$Maybe$withDefault,
					_List_Nil,
					A2(
						$elm$core$Maybe$map,
						function (d) {
							return _List_fromArray(
								[
									A2($author$project$Machine$AskTalk, d, $elm$core$Maybe$Nothing)
								]);
						},
						f.cc)))));
};
var $elm$core$Platform$Cmd$batch = _Platform_batch;
var $elm$core$Platform$Cmd$none = $elm$core$Platform$Cmd$batch(_List_Nil);
var $elm$json$Json$Encode$bool = _Json_wrap;
var $elm$json$Json$Encode$int = _Json_wrap;
var $elm$json$Json$Encode$null = _Json_encodeNull;
var $elm$json$Json$Encode$object = function (pairs) {
	return _Json_wrap(
		A3(
			$elm$core$List$foldl,
			F2(
				function (_v0, obj) {
					var k = _v0.a;
					var v = _v0.b;
					return A3(_Json_addField, k, v, obj);
				}),
			_Json_emptyObject(0),
			pairs));
};
var $elm$json$Json$Encode$string = _Json_wrap;
var $author$project$Protocol$encode = function (out) {
	var msg = F2(
		function (t, fields) {
			return $elm$json$Json$Encode$object(
				A2(
					$elm$core$List$cons,
					_Utils_Tuple2(
						't',
						$elm$json$Json$Encode$string(t)),
					fields));
		});
	switch (out.$) {
		case 0:
			return A2(msg, 'speech.start', _List_Nil);
		case 1:
			return A2(msg, 'speech.stop', _List_Nil);
		case 2:
			return A2(msg, 'speech.abort', _List_Nil);
		case 3:
			return A2(msg, 'audio.unlock', _List_Nil);
		case 4:
			var clip = out.a;
			var url = out.b;
			return A2(
				msg,
				'audio.load',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'clip',
						$elm$json$Json$Encode$int(clip)),
						_Utils_Tuple2(
						'url',
						$elm$json$Json$Encode$string(url))
					]));
		case 5:
			var clip = out.a;
			return A2(
				msg,
				'audio.play',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'clip',
						$elm$json$Json$Encode$int(clip))
					]));
		case 6:
			return A2(msg, 'audio.stop', _List_Nil);
		case 7:
			var kind = out.a;
			return A2(
				msg,
				'haptic',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'kind',
						$elm$json$Json$Encode$string(
							function () {
								switch (kind) {
									case 0:
										return 'tap';
									case 1:
										return 'send';
									case 2:
										return 'back';
									case 3:
										return 'reply';
									case 4:
										return 'warn';
									default:
										return 'copy';
								}
							}()))
					]));
		case 8:
			var text = out.a;
			return A2(
				msg,
				'copy',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'text',
						$elm$json$Json$Encode$string(text))
					]));
		case 10:
			var p = out.a;
			return A2(
				msg,
				'edit.phrase',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'id',
						$elm$json$Json$Encode$int(p.aU)),
						_Utils_Tuple2(
						'text',
						$elm$json$Json$Encode$string(p.c2)),
						_Utils_Tuple2(
						'final',
						$elm$json$Json$Encode$bool(p.dK))
					]));
		case 9:
			return A2(msg, 'edit.focus', _List_Nil);
		case 11:
			var key = out.a;
			var value = out.b;
			return A2(
				msg,
				'store',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'key',
						$elm$json$Json$Encode$string(key)),
						_Utils_Tuple2('value', value)
					]));
		case 12:
			var stream = out.a;
			var url = out.b;
			var body = out.c;
			return A2(
				msg,
				'send.open',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'stream',
						$elm$json$Json$Encode$int(stream)),
						_Utils_Tuple2(
						'url',
						$elm$json$Json$Encode$string(url)),
						_Utils_Tuple2('body', body)
					]));
		case 13:
			var stream = out.a;
			return A2(
				msg,
				'send.close',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'stream',
						$elm$json$Json$Encode$int(stream))
					]));
		case 14:
			var probe = out.a;
			var url = out.b;
			return A2(
				msg,
				'probe',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'probe',
						$elm$json$Json$Encode$int(probe)),
						_Utils_Tuple2(
						'url',
						$elm$json$Json$Encode$string(url))
					]));
		case 15:
			var url = out.a;
			return A2(
				msg,
				'go',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'url',
						$elm$json$Json$Encode$string(url))
					]));
		case 16:
			var on = out.a;
			return A2(
				msg,
				'awake',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'on',
						$elm$json$Json$Encode$bool(on))
					]));
		case 18:
			return A2(msg, 'demo.leave', _List_Nil);
		case 20:
			return A2(msg, 'scan', _List_Nil);
		case 21:
			var computer = out.a;
			return A2(
				msg,
				'forget',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'url',
						A2(
							$elm$core$Maybe$withDefault,
							$elm$json$Json$Encode$null,
							A2($elm$core$Maybe$map, $elm$json$Json$Encode$string, computer)))
					]));
		case 22:
			return A2(msg, 'tailscale.check', _List_Nil);
		case 23:
			return A2(msg, 'tailscale.open', _List_Nil);
		case 19:
			var on = out.a;
			return A2(
				msg,
				'feed.follow',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'on',
						$elm$json$Json$Encode$bool(on))
					]));
		case 17:
			var l = out.a;
			return A2(
				msg,
				'lasso',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'state',
						$elm$json$Json$Encode$string(l.G)),
						_Utils_Tuple2(
						'sends',
						$elm$json$Json$Encode$bool(l.es))
					]));
		case 24:
			var u = out.a;
			return A2(
				msg,
				'upload.start',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'id',
						$elm$json$Json$Encode$int(u.aU)),
						_Utils_Tuple2(
						'url',
						$elm$json$Json$Encode$string(u.a0)),
						_Utils_Tuple2('file', u.K)
					]));
		case 25:
			var id = out.a;
			return A2(
				msg,
				'upload.stop',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'id',
						$elm$json$Json$Encode$int(id))
					]));
		case 26:
			var f = out.a;
			return A2(
				msg,
				'file.open',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'url',
						$elm$json$Json$Encode$string(f.a0)),
						_Utils_Tuple2(
						'name',
						$elm$json$Json$Encode$string(f.aH)),
						_Utils_Tuple2(
						'type',
						$elm$json$Json$Encode$string(f.bS))
					]));
		default:
			var f = out.a;
			return A2(
				msg,
				'file.share',
				_List_fromArray(
					[
						_Utils_Tuple2(
						'url',
						$elm$json$Json$Encode$string(f.a0)),
						_Utils_Tuple2(
						'name',
						$elm$json$Json$Encode$string(f.aH)),
						_Utils_Tuple2(
						'type',
						$elm$json$Json$Encode$string(f.bS)),
						_Utils_Tuple2(
						'file',
						A2($elm$core$Maybe$withDefault, $elm$json$Json$Encode$null, f.K))
					]));
	}
};
var $elm$json$Json$Encode$list = F2(
	function (func, entries) {
		return _Json_wrap(
			A3(
				$elm$core$List$foldl,
				_Json_addEntry(func),
				_Json_emptyArray(0),
				entries));
	});
var $elm$http$Http$BadBody = function (a) {
	return {$: 4, a: a};
};
var $elm$http$Http$BadStatus = function (a) {
	return {$: 3, a: a};
};
var $elm$http$Http$BadUrl = function (a) {
	return {$: 0, a: a};
};
var $author$project$Machine$GotAnswer = F2(
	function (a, b) {
		return {$: 62, a: a, b: b};
	});
var $author$project$Machine$GotComputers = function (a) {
	return {$: 7, a: a};
};
var $author$project$Machine$GotDoing = F2(
	function (a, b) {
		return {$: 64, a: a, b: b};
	});
var $author$project$Machine$GotHerd = function (a) {
	return {$: 4, a: a};
};
var $author$project$Machine$GotPicked = function (a) {
	return {$: 6, a: a};
};
var $author$project$Machine$GotPrompt = F2(
	function (a, b) {
		return {$: 53, a: a, b: b};
	});
var $author$project$Machine$GotScreen = F2(
	function (a, b) {
		return {$: 15, a: a, b: b};
	});
var $author$project$Machine$GotTalk = F2(
	function (a, b) {
		return {$: 5, a: a, b: b};
	});
var $author$project$Machine$GotWorkScreen = F2(
	function (a, b) {
		return {$: 65, a: a, b: b};
	});
var $elm$http$Http$NetworkError = {$: 2};
var $author$project$Api$NoDoingHere = {$: 1};
var $elm$http$Http$Timeout = {$: 1};
var $author$project$Machine$TimerFired = function (a) {
	return {$: 1, a: a};
};
var $author$project$Machine$ViewerScrolled = {$: 49};
var $author$project$Api$terminalToString = function (_v0) {
	var t = _v0;
	return t;
};
var $author$project$Api$answerBody = function (a) {
	return $elm$json$Json$Encode$object(
		_List_fromArray(
			[
				_Utils_Tuple2(
				'terminal',
				$elm$json$Json$Encode$string(
					$author$project$Api$terminalToString(a.a$))),
				_Utils_Tuple2(
				'id',
				$elm$json$Json$Encode$string(a.aU)),
				_Utils_Tuple2(
				'answers',
				A2(
					$elm$json$Json$Encode$list,
					function (part) {
						switch (part.$) {
							case 0:
								var n = part.a;
								return $elm$json$Json$Encode$object(
									_List_fromArray(
										[
											_Utils_Tuple2(
											'pick',
											$elm$json$Json$Encode$int(n))
										]));
							case 1:
								var ns = part.a;
								return $elm$json$Json$Encode$object(
									_List_fromArray(
										[
											_Utils_Tuple2(
											'picks',
											A2($elm$json$Json$Encode$list, $elm$json$Json$Encode$int, ns))
										]));
							default:
								var w = part.a;
								return $elm$json$Json$Encode$object(
									_List_fromArray(
										[
											_Utils_Tuple2(
											'text',
											$elm$json$Json$Encode$string(w))
										]));
						}
					},
					a.dk))
			]));
};
var $author$project$Api$AnswerReply = F3(
	function (ok, why, prompt) {
		return {ed: ok, ej: prompt, eG: why};
	});
var $author$project$Api$flag = function (field) {
	return $elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, field, $elm$json$Json$Decode$bool),
				$elm$json$Json$Decode$succeed(false)
			]));
};
var $author$project$Api$Choice = 1;
var $author$project$Api$Multi = 2;
var $author$project$Api$Permission = 0;
var $author$project$Api$Trust = 3;
var $author$project$Api$UnknownPrompt = 4;
var $elm$json$Json$Decode$andThen = _Json_andThen;
var $elm$core$List$any = F2(
	function (isOkay, list) {
		any:
		while (true) {
			if (!list.b) {
				return false;
			} else {
				var x = list.a;
				var xs = list.b;
				if (isOkay(x)) {
					return true;
				} else {
					var $temp$isOkay = isOkay,
						$temp$list = xs;
					isOkay = $temp$isOkay;
					list = $temp$list;
					continue any;
				}
			}
		}
	});
var $elm$core$Basics$composeR = F3(
	function (f, g, x) {
		return g(
			f(x));
	});
var $elm$core$List$member = F2(
	function (x, xs) {
		return A2(
			$elm$core$List$any,
			function (a) {
				return _Utils_eq(a, x);
			},
			xs);
	});
var $author$project$Api$NoPrompt = 5;
var $author$project$Api$text = function (field) {
	return $elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2(
				$elm$json$Json$Decode$field,
				field,
				$elm$json$Json$Decode$oneOf(
					_List_fromArray(
						[
							$elm$json$Json$Decode$string,
							$elm$json$Json$Decode$null('')
						]))),
				$elm$json$Json$Decode$succeed('')
			]));
};
var $author$project$Api$promptKind = A2(
	$elm$json$Json$Decode$map,
	function (k) {
		switch (k) {
			case 'permission':
				return 0;
			case 'choice':
				return 1;
			case 'multi':
				return 2;
			case 'trust':
				return 3;
			case 'none':
				return 5;
			default:
				return 4;
		}
	},
	$author$project$Api$text('kind'));
var $author$project$Api$PromptOption = F4(
	function (label, description, other, no) {
		return {dB: description, dW: label, d4: no, eh: other};
	});
var $author$project$Api$Question = F4(
	function (header, question, many, options) {
		return {dN: header, d0: many, cA: options, ek: question};
	});
var $author$project$Api$question = A5(
	$elm$json$Json$Decode$map4,
	$author$project$Api$Question,
	$author$project$Api$text('header'),
	$author$project$Api$text('question'),
	$author$project$Api$flag('many'),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2(
				$elm$json$Json$Decode$field,
				'options',
				$elm$json$Json$Decode$list(
					A5(
						$elm$json$Json$Decode$map4,
						$author$project$Api$PromptOption,
						$author$project$Api$text('label'),
						$author$project$Api$text('description'),
						$author$project$Api$flag('other'),
						$author$project$Api$flag('no')))),
				$elm$json$Json$Decode$succeed(_List_Nil)
			])));
var $author$project$Api$prompt = A2(
	$elm$json$Json$Decode$andThen,
	function (f) {
		return A2(
			$elm$json$Json$Decode$map,
			f,
			$author$project$Api$text('screen'));
	},
	A9(
		$elm$json$Json$Decode$map8,
		F8(
			function (t, kind, id, summary, title, command, detail, questions) {
				return function (scr) {
					return {
						b8: command,
						cd: detail,
						aU: id,
						bq: (A2(
							$elm$core$List$member,
							kind,
							_List_fromArray(
								[0, 1, 2, 3])) && (_Utils_eq(questions, _List_Nil) || A2(
							$elm$core$List$any,
							A2(
								$elm$core$Basics$composeR,
								function ($) {
									return $.cA;
								},
								$elm$core$List$isEmpty),
							questions))) ? 4 : kind,
						cK: questions,
						cR: scr,
						c0: summary,
						a$: t,
						c3: title
					};
				};
			}),
		A2(
			$elm$json$Json$Decode$map,
			$elm$core$Basics$identity,
			$author$project$Api$text('terminal')),
		$author$project$Api$promptKind,
		$author$project$Api$text('id'),
		$author$project$Api$text('summary'),
		$author$project$Api$text('title'),
		$author$project$Api$text('command'),
		$author$project$Api$text('detail'),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$field,
					'questions',
					$elm$json$Json$Decode$list($author$project$Api$question)),
					$elm$json$Json$Decode$succeed(_List_Nil)
				]))));
var $author$project$Api$answerReply = A4(
	$elm$json$Json$Decode$map3,
	$author$project$Api$AnswerReply,
	$author$project$Api$flag('ok'),
	$author$project$Api$text('why'),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2(
				$elm$json$Json$Decode$field,
				'prompt',
				$elm$json$Json$Decode$nullable($author$project$Api$prompt)),
				$elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing)
			])));
var $elm$core$Basics$composeL = F3(
	function (g, f, x) {
		return g(
			f(x));
	});
var $elm$core$Task$onError = _Scheduler_onError;
var $elm$core$Task$attempt = F2(
	function (resultToMessage, task) {
		return $elm$core$Task$command(
			A2(
				$elm$core$Task$onError,
				A2(
					$elm$core$Basics$composeL,
					A2($elm$core$Basics$composeL, $elm$core$Task$succeed, resultToMessage),
					$elm$core$Result$Err),
				A2(
					$elm$core$Task$andThen,
					A2(
						$elm$core$Basics$composeL,
						A2($elm$core$Basics$composeL, $elm$core$Task$succeed, resultToMessage),
						$elm$core$Result$Ok),
					task)));
	});
var $author$project$Api$ComputerList = F2(
	function (here, computers) {
		return {dw: computers, dP: here};
	});
var $elm$core$List$takeReverse = F3(
	function (n, list, kept) {
		takeReverse:
		while (true) {
			if (n <= 0) {
				return kept;
			} else {
				if (!list.b) {
					return kept;
				} else {
					var x = list.a;
					var xs = list.b;
					var $temp$n = n - 1,
						$temp$list = xs,
						$temp$kept = A2($elm$core$List$cons, x, kept);
					n = $temp$n;
					list = $temp$list;
					kept = $temp$kept;
					continue takeReverse;
				}
			}
		}
	});
var $elm$core$List$takeTailRec = F2(
	function (n, list) {
		return $elm$core$List$reverse(
			A3($elm$core$List$takeReverse, n, list, _List_Nil));
	});
var $elm$core$List$takeFast = F3(
	function (ctr, n, list) {
		if (n <= 0) {
			return _List_Nil;
		} else {
			var _v0 = _Utils_Tuple2(n, list);
			_v0$1:
			while (true) {
				_v0$5:
				while (true) {
					if (!_v0.b.b) {
						return list;
					} else {
						if (_v0.b.b.b) {
							switch (_v0.a) {
								case 1:
									break _v0$1;
								case 2:
									var _v2 = _v0.b;
									var x = _v2.a;
									var _v3 = _v2.b;
									var y = _v3.a;
									return _List_fromArray(
										[x, y]);
								case 3:
									if (_v0.b.b.b.b) {
										var _v4 = _v0.b;
										var x = _v4.a;
										var _v5 = _v4.b;
										var y = _v5.a;
										var _v6 = _v5.b;
										var z = _v6.a;
										return _List_fromArray(
											[x, y, z]);
									} else {
										break _v0$5;
									}
								default:
									if (_v0.b.b.b.b && _v0.b.b.b.b.b) {
										var _v7 = _v0.b;
										var x = _v7.a;
										var _v8 = _v7.b;
										var y = _v8.a;
										var _v9 = _v8.b;
										var z = _v9.a;
										var _v10 = _v9.b;
										var w = _v10.a;
										var tl = _v10.b;
										return (ctr > 1000) ? A2(
											$elm$core$List$cons,
											x,
											A2(
												$elm$core$List$cons,
												y,
												A2(
													$elm$core$List$cons,
													z,
													A2(
														$elm$core$List$cons,
														w,
														A2($elm$core$List$takeTailRec, n - 4, tl))))) : A2(
											$elm$core$List$cons,
											x,
											A2(
												$elm$core$List$cons,
												y,
												A2(
													$elm$core$List$cons,
													z,
													A2(
														$elm$core$List$cons,
														w,
														A3($elm$core$List$takeFast, ctr + 1, n - 4, tl)))));
									} else {
										break _v0$5;
									}
							}
						} else {
							if (_v0.a === 1) {
								break _v0$1;
							} else {
								break _v0$5;
							}
						}
					}
				}
				return list;
			}
			var _v1 = _v0.b;
			var x = _v1.a;
			return _List_fromArray(
				[x]);
		}
	});
var $elm$core$List$take = F2(
	function (n, list) {
		return A3($elm$core$List$takeFast, 0, n, list);
	});
var $author$project$Api$computers = A3(
	$elm$json$Json$Decode$map2,
	$author$project$Api$ComputerList,
	$author$project$Api$text('here'),
	A2(
		$elm$json$Json$Decode$field,
		'computers',
		$elm$json$Json$Decode$nullable(
			A2(
				$elm$json$Json$Decode$map,
				A2(
					$elm$core$Basics$composeR,
					$elm$core$List$filterMap($elm$core$Basics$identity),
					$elm$core$List$take(20)),
				$elm$json$Json$Decode$list(
					A3(
						$elm$json$Json$Decode$map2,
						F2(
							function (n, l) {
								return A2(
									$elm$core$Maybe$map,
									$author$project$Api$Computer(
										A2($elm$core$String$left, 80, n)),
									l);
							}),
						A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
						$elm$json$Json$Decode$oneOf(
							_List_fromArray(
								[
									A2(
									$elm$json$Json$Decode$field,
									'link',
									A2($elm$json$Json$Decode$map, $author$project$Api$parseLink, $elm$json$Json$Decode$string)),
									A2(
									$elm$json$Json$Decode$field,
									'origin',
									A2($elm$json$Json$Decode$map, $author$project$Api$parseOrigin, $elm$json$Json$Decode$string))
								]))))))));
var $elm$json$Json$Decode$decodeString = _Json_runOnString;
var $author$project$Api$destEncode = function (d) {
	return $elm$json$Json$Encode$object(
		_List_fromArray(
			[
				_Utils_Tuple2(
				'terminal',
				$elm$json$Json$Encode$string(
					$author$project$Api$terminalToString(d.a$))),
				_Utils_Tuple2(
				'name',
				$elm$json$Json$Encode$string(d.aH)),
				_Utils_Tuple2(
				'machine',
				$elm$json$Json$Encode$string(d.bP)),
				_Utils_Tuple2(
				'space',
				$elm$json$Json$Encode$string(d.cY))
			]));
};
var $author$project$Api$Doing = function (a) {
	return {$: 0, a: a};
};
var $author$project$Api$doing = A4(
	$elm$json$Json$Decode$map3,
	F3(
		function (s, w, l) {
			return $author$project$Api$Doing(
				{d_: l, bX: s, eJ: w});
		}),
	$author$project$Api$text('status'),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, 'working', $elm$json$Json$Decode$bool),
				A2(
				$elm$json$Json$Decode$map,
				$elm$core$Basics$eq('working'),
				$author$project$Api$text('status'))
			])),
	$author$project$Api$text('doing'));
var $elm$http$Http$BadStatus_ = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $elm$http$Http$BadUrl_ = function (a) {
	return {$: 0, a: a};
};
var $elm$http$Http$GoodStatus_ = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $elm$http$Http$NetworkError_ = {$: 2};
var $elm$http$Http$Receiving = function (a) {
	return {$: 1, a: a};
};
var $elm$http$Http$Sending = function (a) {
	return {$: 0, a: a};
};
var $elm$http$Http$Timeout_ = {$: 1};
var $elm$core$Maybe$isJust = function (maybe) {
	if (!maybe.$) {
		return true;
	} else {
		return false;
	}
};
var $elm$core$Platform$sendToSelf = _Platform_sendToSelf;
var $elm$core$Basics$compare = _Utils_compare;
var $elm$core$Dict$get = F2(
	function (targetKey, dict) {
		get:
		while (true) {
			if (dict.$ === -2) {
				return $elm$core$Maybe$Nothing;
			} else {
				var key = dict.b;
				var value = dict.c;
				var left = dict.d;
				var right = dict.e;
				var _v1 = A2($elm$core$Basics$compare, targetKey, key);
				switch (_v1) {
					case 0:
						var $temp$targetKey = targetKey,
							$temp$dict = left;
						targetKey = $temp$targetKey;
						dict = $temp$dict;
						continue get;
					case 1:
						return $elm$core$Maybe$Just(value);
					default:
						var $temp$targetKey = targetKey,
							$temp$dict = right;
						targetKey = $temp$targetKey;
						dict = $temp$dict;
						continue get;
				}
			}
		}
	});
var $elm$core$Dict$Black = 1;
var $elm$core$Dict$RBNode_elm_builtin = F5(
	function (a, b, c, d, e) {
		return {$: -1, a: a, b: b, c: c, d: d, e: e};
	});
var $elm$core$Dict$Red = 0;
var $elm$core$Dict$balance = F5(
	function (color, key, value, left, right) {
		if ((right.$ === -1) && (!right.a)) {
			var _v1 = right.a;
			var rK = right.b;
			var rV = right.c;
			var rLeft = right.d;
			var rRight = right.e;
			if ((left.$ === -1) && (!left.a)) {
				var _v3 = left.a;
				var lK = left.b;
				var lV = left.c;
				var lLeft = left.d;
				var lRight = left.e;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					0,
					key,
					value,
					A5($elm$core$Dict$RBNode_elm_builtin, 1, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 1, rK, rV, rLeft, rRight));
			} else {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					color,
					rK,
					rV,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, key, value, left, rLeft),
					rRight);
			}
		} else {
			if ((((left.$ === -1) && (!left.a)) && (left.d.$ === -1)) && (!left.d.a)) {
				var _v5 = left.a;
				var lK = left.b;
				var lV = left.c;
				var _v6 = left.d;
				var _v7 = _v6.a;
				var llK = _v6.b;
				var llV = _v6.c;
				var llLeft = _v6.d;
				var llRight = _v6.e;
				var lRight = left.e;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					0,
					lK,
					lV,
					A5($elm$core$Dict$RBNode_elm_builtin, 1, llK, llV, llLeft, llRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 1, key, value, lRight, right));
			} else {
				return A5($elm$core$Dict$RBNode_elm_builtin, color, key, value, left, right);
			}
		}
	});
var $elm$core$Dict$insertHelp = F3(
	function (key, value, dict) {
		if (dict.$ === -2) {
			return A5($elm$core$Dict$RBNode_elm_builtin, 0, key, value, $elm$core$Dict$RBEmpty_elm_builtin, $elm$core$Dict$RBEmpty_elm_builtin);
		} else {
			var nColor = dict.a;
			var nKey = dict.b;
			var nValue = dict.c;
			var nLeft = dict.d;
			var nRight = dict.e;
			var _v1 = A2($elm$core$Basics$compare, key, nKey);
			switch (_v1) {
				case 0:
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						A3($elm$core$Dict$insertHelp, key, value, nLeft),
						nRight);
				case 1:
					return A5($elm$core$Dict$RBNode_elm_builtin, nColor, nKey, value, nLeft, nRight);
				default:
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						nLeft,
						A3($elm$core$Dict$insertHelp, key, value, nRight));
			}
		}
	});
var $elm$core$Dict$insert = F3(
	function (key, value, dict) {
		var _v0 = A3($elm$core$Dict$insertHelp, key, value, dict);
		if ((_v0.$ === -1) && (!_v0.a)) {
			var _v1 = _v0.a;
			var k = _v0.b;
			var v = _v0.c;
			var l = _v0.d;
			var r = _v0.e;
			return A5($elm$core$Dict$RBNode_elm_builtin, 1, k, v, l, r);
		} else {
			var x = _v0;
			return x;
		}
	});
var $elm$core$Dict$getMin = function (dict) {
	getMin:
	while (true) {
		if ((dict.$ === -1) && (dict.d.$ === -1)) {
			var left = dict.d;
			var $temp$dict = left;
			dict = $temp$dict;
			continue getMin;
		} else {
			return dict;
		}
	}
};
var $elm$core$Dict$moveRedLeft = function (dict) {
	if (((dict.$ === -1) && (dict.d.$ === -1)) && (dict.e.$ === -1)) {
		if ((dict.e.d.$ === -1) && (!dict.e.d.a)) {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v1 = dict.d;
			var lClr = _v1.a;
			var lK = _v1.b;
			var lV = _v1.c;
			var lLeft = _v1.d;
			var lRight = _v1.e;
			var _v2 = dict.e;
			var rClr = _v2.a;
			var rK = _v2.b;
			var rV = _v2.c;
			var rLeft = _v2.d;
			var _v3 = rLeft.a;
			var rlK = rLeft.b;
			var rlV = rLeft.c;
			var rlL = rLeft.d;
			var rlR = rLeft.e;
			var rRight = _v2.e;
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				0,
				rlK,
				rlV,
				A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					rlL),
				A5($elm$core$Dict$RBNode_elm_builtin, 1, rK, rV, rlR, rRight));
		} else {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v4 = dict.d;
			var lClr = _v4.a;
			var lK = _v4.b;
			var lV = _v4.c;
			var lLeft = _v4.d;
			var lRight = _v4.e;
			var _v5 = dict.e;
			var rClr = _v5.a;
			var rK = _v5.b;
			var rV = _v5.c;
			var rLeft = _v5.d;
			var rRight = _v5.e;
			if (clr === 1) {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight));
			} else {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight));
			}
		}
	} else {
		return dict;
	}
};
var $elm$core$Dict$moveRedRight = function (dict) {
	if (((dict.$ === -1) && (dict.d.$ === -1)) && (dict.e.$ === -1)) {
		if ((dict.d.d.$ === -1) && (!dict.d.d.a)) {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v1 = dict.d;
			var lClr = _v1.a;
			var lK = _v1.b;
			var lV = _v1.c;
			var _v2 = _v1.d;
			var _v3 = _v2.a;
			var llK = _v2.b;
			var llV = _v2.c;
			var llLeft = _v2.d;
			var llRight = _v2.e;
			var lRight = _v1.e;
			var _v4 = dict.e;
			var rClr = _v4.a;
			var rK = _v4.b;
			var rV = _v4.c;
			var rLeft = _v4.d;
			var rRight = _v4.e;
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				0,
				lK,
				lV,
				A5($elm$core$Dict$RBNode_elm_builtin, 1, llK, llV, llLeft, llRight),
				A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					lRight,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight)));
		} else {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v5 = dict.d;
			var lClr = _v5.a;
			var lK = _v5.b;
			var lV = _v5.c;
			var lLeft = _v5.d;
			var lRight = _v5.e;
			var _v6 = dict.e;
			var rClr = _v6.a;
			var rK = _v6.b;
			var rV = _v6.c;
			var rLeft = _v6.d;
			var rRight = _v6.e;
			if (clr === 1) {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight));
			} else {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight));
			}
		}
	} else {
		return dict;
	}
};
var $elm$core$Dict$removeHelpPrepEQGT = F7(
	function (targetKey, dict, color, key, value, left, right) {
		if ((left.$ === -1) && (!left.a)) {
			var _v1 = left.a;
			var lK = left.b;
			var lV = left.c;
			var lLeft = left.d;
			var lRight = left.e;
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				color,
				lK,
				lV,
				lLeft,
				A5($elm$core$Dict$RBNode_elm_builtin, 0, key, value, lRight, right));
		} else {
			_v2$2:
			while (true) {
				if ((right.$ === -1) && (right.a === 1)) {
					if (right.d.$ === -1) {
						if (right.d.a === 1) {
							var _v3 = right.a;
							var _v4 = right.d;
							var _v5 = _v4.a;
							return $elm$core$Dict$moveRedRight(dict);
						} else {
							break _v2$2;
						}
					} else {
						var _v6 = right.a;
						var _v7 = right.d;
						return $elm$core$Dict$moveRedRight(dict);
					}
				} else {
					break _v2$2;
				}
			}
			return dict;
		}
	});
var $elm$core$Dict$removeMin = function (dict) {
	if ((dict.$ === -1) && (dict.d.$ === -1)) {
		var color = dict.a;
		var key = dict.b;
		var value = dict.c;
		var left = dict.d;
		var lColor = left.a;
		var lLeft = left.d;
		var right = dict.e;
		if (lColor === 1) {
			if ((lLeft.$ === -1) && (!lLeft.a)) {
				var _v3 = lLeft.a;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					color,
					key,
					value,
					$elm$core$Dict$removeMin(left),
					right);
			} else {
				var _v4 = $elm$core$Dict$moveRedLeft(dict);
				if (_v4.$ === -1) {
					var nColor = _v4.a;
					var nKey = _v4.b;
					var nValue = _v4.c;
					var nLeft = _v4.d;
					var nRight = _v4.e;
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						$elm$core$Dict$removeMin(nLeft),
						nRight);
				} else {
					return $elm$core$Dict$RBEmpty_elm_builtin;
				}
			}
		} else {
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				color,
				key,
				value,
				$elm$core$Dict$removeMin(left),
				right);
		}
	} else {
		return $elm$core$Dict$RBEmpty_elm_builtin;
	}
};
var $elm$core$Dict$removeHelp = F2(
	function (targetKey, dict) {
		if (dict.$ === -2) {
			return $elm$core$Dict$RBEmpty_elm_builtin;
		} else {
			var color = dict.a;
			var key = dict.b;
			var value = dict.c;
			var left = dict.d;
			var right = dict.e;
			if (_Utils_cmp(targetKey, key) < 0) {
				if ((left.$ === -1) && (left.a === 1)) {
					var _v4 = left.a;
					var lLeft = left.d;
					if ((lLeft.$ === -1) && (!lLeft.a)) {
						var _v6 = lLeft.a;
						return A5(
							$elm$core$Dict$RBNode_elm_builtin,
							color,
							key,
							value,
							A2($elm$core$Dict$removeHelp, targetKey, left),
							right);
					} else {
						var _v7 = $elm$core$Dict$moveRedLeft(dict);
						if (_v7.$ === -1) {
							var nColor = _v7.a;
							var nKey = _v7.b;
							var nValue = _v7.c;
							var nLeft = _v7.d;
							var nRight = _v7.e;
							return A5(
								$elm$core$Dict$balance,
								nColor,
								nKey,
								nValue,
								A2($elm$core$Dict$removeHelp, targetKey, nLeft),
								nRight);
						} else {
							return $elm$core$Dict$RBEmpty_elm_builtin;
						}
					}
				} else {
					return A5(
						$elm$core$Dict$RBNode_elm_builtin,
						color,
						key,
						value,
						A2($elm$core$Dict$removeHelp, targetKey, left),
						right);
				}
			} else {
				return A2(
					$elm$core$Dict$removeHelpEQGT,
					targetKey,
					A7($elm$core$Dict$removeHelpPrepEQGT, targetKey, dict, color, key, value, left, right));
			}
		}
	});
var $elm$core$Dict$removeHelpEQGT = F2(
	function (targetKey, dict) {
		if (dict.$ === -1) {
			var color = dict.a;
			var key = dict.b;
			var value = dict.c;
			var left = dict.d;
			var right = dict.e;
			if (_Utils_eq(targetKey, key)) {
				var _v1 = $elm$core$Dict$getMin(right);
				if (_v1.$ === -1) {
					var minKey = _v1.b;
					var minValue = _v1.c;
					return A5(
						$elm$core$Dict$balance,
						color,
						minKey,
						minValue,
						left,
						$elm$core$Dict$removeMin(right));
				} else {
					return $elm$core$Dict$RBEmpty_elm_builtin;
				}
			} else {
				return A5(
					$elm$core$Dict$balance,
					color,
					key,
					value,
					left,
					A2($elm$core$Dict$removeHelp, targetKey, right));
			}
		} else {
			return $elm$core$Dict$RBEmpty_elm_builtin;
		}
	});
var $elm$core$Dict$remove = F2(
	function (key, dict) {
		var _v0 = A2($elm$core$Dict$removeHelp, key, dict);
		if ((_v0.$ === -1) && (!_v0.a)) {
			var _v1 = _v0.a;
			var k = _v0.b;
			var v = _v0.c;
			var l = _v0.d;
			var r = _v0.e;
			return A5($elm$core$Dict$RBNode_elm_builtin, 1, k, v, l, r);
		} else {
			var x = _v0;
			return x;
		}
	});
var $elm$core$Dict$update = F3(
	function (targetKey, alter, dictionary) {
		var _v0 = alter(
			A2($elm$core$Dict$get, targetKey, dictionary));
		if (!_v0.$) {
			var value = _v0.a;
			return A3($elm$core$Dict$insert, targetKey, value, dictionary);
		} else {
			return A2($elm$core$Dict$remove, targetKey, dictionary);
		}
	});
var $elm$http$Http$emptyBody = _Http_emptyBody;
var $elm$http$Http$expectStringResponse = F2(
	function (toMsg, toResult) {
		return A3(
			_Http_expect,
			'',
			$elm$core$Basics$identity,
			A2($elm$core$Basics$composeR, toResult, toMsg));
	});
var $elm$core$Result$mapError = F2(
	function (f, result) {
		if (!result.$) {
			var v = result.a;
			return $elm$core$Result$Ok(v);
		} else {
			var e = result.a;
			return $elm$core$Result$Err(
				f(e));
		}
	});
var $elm$http$Http$resolve = F2(
	function (toResult, response) {
		switch (response.$) {
			case 0:
				var url = response.a;
				return $elm$core$Result$Err(
					$elm$http$Http$BadUrl(url));
			case 1:
				return $elm$core$Result$Err($elm$http$Http$Timeout);
			case 2:
				return $elm$core$Result$Err($elm$http$Http$NetworkError);
			case 3:
				var metadata = response.a;
				return $elm$core$Result$Err(
					$elm$http$Http$BadStatus(metadata.bY));
			default:
				var body = response.b;
				return A2(
					$elm$core$Result$mapError,
					$elm$http$Http$BadBody,
					toResult(body));
		}
	});
var $elm$http$Http$expectJson = F2(
	function (toMsg, decoder) {
		return A2(
			$elm$http$Http$expectStringResponse,
			toMsg,
			$elm$http$Http$resolve(
				function (string) {
					return A2(
						$elm$core$Result$mapError,
						$elm$json$Json$Decode$errorToString,
						A2($elm$json$Json$Decode$decodeString, decoder, string));
				}));
	});
var $elm$http$Http$Request = function (a) {
	return {$: 1, a: a};
};
var $elm$http$Http$State = F2(
	function (reqs, subs) {
		return {cM: reqs, c$: subs};
	});
var $elm$http$Http$init = $elm$core$Task$succeed(
	A2($elm$http$Http$State, $elm$core$Dict$empty, _List_Nil));
var $elm$core$Process$kill = _Scheduler_kill;
var $elm$core$Process$spawn = _Scheduler_spawn;
var $elm$http$Http$updateReqs = F3(
	function (router, cmds, reqs) {
		updateReqs:
		while (true) {
			if (!cmds.b) {
				return $elm$core$Task$succeed(reqs);
			} else {
				var cmd = cmds.a;
				var otherCmds = cmds.b;
				if (!cmd.$) {
					var tracker = cmd.a;
					var _v2 = A2($elm$core$Dict$get, tracker, reqs);
					if (_v2.$ === 1) {
						var $temp$router = router,
							$temp$cmds = otherCmds,
							$temp$reqs = reqs;
						router = $temp$router;
						cmds = $temp$cmds;
						reqs = $temp$reqs;
						continue updateReqs;
					} else {
						var pid = _v2.a;
						return A2(
							$elm$core$Task$andThen,
							function (_v3) {
								return A3(
									$elm$http$Http$updateReqs,
									router,
									otherCmds,
									A2($elm$core$Dict$remove, tracker, reqs));
							},
							$elm$core$Process$kill(pid));
					}
				} else {
					var req = cmd.a;
					return A2(
						$elm$core$Task$andThen,
						function (pid) {
							var _v4 = req.bC;
							if (_v4.$ === 1) {
								return A3($elm$http$Http$updateReqs, router, otherCmds, reqs);
							} else {
								var tracker = _v4.a;
								return A3(
									$elm$http$Http$updateReqs,
									router,
									otherCmds,
									A3($elm$core$Dict$insert, tracker, pid, reqs));
							}
						},
						$elm$core$Process$spawn(
							A3(
								_Http_toTask,
								router,
								$elm$core$Platform$sendToApp(router),
								req)));
				}
			}
		}
	});
var $elm$http$Http$onEffects = F4(
	function (router, cmds, subs, state) {
		return A2(
			$elm$core$Task$andThen,
			function (reqs) {
				return $elm$core$Task$succeed(
					A2($elm$http$Http$State, reqs, subs));
			},
			A3($elm$http$Http$updateReqs, router, cmds, state.cM));
	});
var $elm$http$Http$maybeSend = F4(
	function (router, desiredTracker, progress, _v0) {
		var actualTracker = _v0.a;
		var toMsg = _v0.b;
		return _Utils_eq(desiredTracker, actualTracker) ? $elm$core$Maybe$Just(
			A2(
				$elm$core$Platform$sendToApp,
				router,
				toMsg(progress))) : $elm$core$Maybe$Nothing;
	});
var $elm$http$Http$onSelfMsg = F3(
	function (router, _v0, state) {
		var tracker = _v0.a;
		var progress = _v0.b;
		return A2(
			$elm$core$Task$andThen,
			function (_v1) {
				return $elm$core$Task$succeed(state);
			},
			$elm$core$Task$sequence(
				A2(
					$elm$core$List$filterMap,
					A3($elm$http$Http$maybeSend, router, tracker, progress),
					state.c$)));
	});
var $elm$http$Http$Cancel = function (a) {
	return {$: 0, a: a};
};
var $elm$http$Http$cmdMap = F2(
	function (func, cmd) {
		if (!cmd.$) {
			var tracker = cmd.a;
			return $elm$http$Http$Cancel(tracker);
		} else {
			var r = cmd.a;
			return $elm$http$Http$Request(
				{
					dj: r.dj,
					bh: r.bh,
					bl: A2(_Http_mapExpect, func, r.bl),
					bo: r.bo,
					bt: r.bt,
					bB: r.bB,
					bC: r.bC,
					a0: r.a0
				});
		}
	});
var $elm$http$Http$MySub = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$http$Http$subMap = F2(
	function (func, _v0) {
		var tracker = _v0.a;
		var toMsg = _v0.b;
		return A2(
			$elm$http$Http$MySub,
			tracker,
			A2($elm$core$Basics$composeR, toMsg, func));
	});
_Platform_effectManagers['Http'] = _Platform_createManager($elm$http$Http$init, $elm$http$Http$onEffects, $elm$http$Http$onSelfMsg, $elm$http$Http$cmdMap, $elm$http$Http$subMap);
var $elm$http$Http$command = _Platform_leaf('Http');
var $elm$http$Http$subscription = _Platform_leaf('Http');
var $elm$http$Http$request = function (r) {
	return $elm$http$Http$command(
		$elm$http$Http$Request(
			{dj: false, bh: r.bh, bl: r.bl, bo: r.bo, bt: r.bt, bB: r.bB, bC: r.bC, a0: r.a0}));
};
var $elm$url$Url$Builder$toQueryPair = function (_v0) {
	var key = _v0.a;
	var value = _v0.b;
	return key + ('=' + value);
};
var $elm$url$Url$Builder$toQuery = function (parameters) {
	if (!parameters.b) {
		return '';
	} else {
		return '?' + A2(
			$elm$core$String$join,
			'&',
			A2($elm$core$List$map, $elm$url$Url$Builder$toQueryPair, parameters));
	}
};
var $elm$url$Url$Builder$absolute = F2(
	function (pathSegments, parameters) {
		return '/' + (A2($elm$core$String$join, '/', pathSegments) + $elm$url$Url$Builder$toQuery(parameters));
	});
var $elm$url$Url$Builder$QueryParameter = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$url$Url$percentEncode = _Url_percentEncode;
var $elm$url$Url$Builder$string = F2(
	function (key, value) {
		return A2(
			$elm$url$Url$Builder$QueryParameter,
			$elm$url$Url$percentEncode(key),
			$elm$url$Url$percentEncode(value));
	});
var $author$project$Api$url = F3(
	function (server, path, params) {
		return _Utils_ap(
			server.b3,
			A2(
				$elm$url$Url$Builder$absolute,
				_List_fromArray(
					[path]),
				A2(
					$elm$core$List$cons,
					A2($elm$url$Url$Builder$string, 'k', server.cn),
					params)));
	});
var $author$project$Main$get = F6(
	function (model, path, params, decoder, toMsg, timeout) {
		return $elm$http$Http$request(
			{
				bh: $elm$http$Http$emptyBody,
				bl: A2($elm$http$Http$expectJson, toMsg, decoder),
				bo: _List_Nil,
				bt: 'GET',
				bB: $elm$core$Maybe$Just(timeout),
				bC: $elm$core$Maybe$Nothing,
				a0: A3($author$project$Api$url, model.ag, path, params)
			});
	});
var $elm$browser$Browser$Dom$getViewportOf = _Browser_getViewportOf;
var $author$project$Api$Herd = F6(
	function (machine, agents, picked, voices, defaultVoice, page) {
		return {di: agents, dA: defaultVoice, bP: machine, ei: page, cC: picked, eF: voices};
	});
var $author$project$Api$VoiceInfo = F2(
	function (name, about) {
		return {df: about, aH: name};
	});
var $author$project$Api$Agent = F8(
	function (dest, app, status, since, active, last, hello, voice) {
		return {dg: active, dl: app, cc: dest, dO: hello, cp: last, eu: since, bX: status, c5: voice};
	});
var $author$project$Api$dest = A5(
	$elm$json$Json$Decode$map4,
	$author$project$Api$Dest,
	A2(
		$elm$json$Json$Decode$field,
		'terminal',
		A2($elm$json$Json$Decode$map, $elm$core$Basics$identity, $elm$json$Json$Decode$string)),
	A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
	$author$project$Api$text('machine'),
	$author$project$Api$text('space'));
var $author$project$Api$Finished = 2;
var $author$project$Api$NeedsYou = 1;
var $author$project$Api$NoStatus = 5;
var $author$project$Api$Ready = 3;
var $author$project$Api$Stopped = 4;
var $author$project$Api$Working = 0;
var $author$project$Api$status = A2(
	$elm$json$Json$Decode$map,
	function (s) {
		switch (s) {
			case 'working':
				return 0;
			case 'blocked':
				return 1;
			case 'done':
				return 2;
			case 'idle':
				return 3;
			case 'error':
				return 4;
			default:
				return 5;
		}
	},
	$author$project$Api$text('status'));
var $author$project$Api$agent = A9(
	$elm$json$Json$Decode$map8,
	$author$project$Api$Agent,
	$author$project$Api$dest,
	$author$project$Api$text('app'),
	$author$project$Api$status,
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, 'since', $elm$json$Json$Decode$int),
				$elm$json$Json$Decode$succeed(0)
			])),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, 'active', $elm$json$Json$Decode$int),
				A2($elm$json$Json$Decode$field, 'since', $elm$json$Json$Decode$int),
				$elm$json$Json$Decode$succeed(0)
			])),
	$author$project$Api$text('last'),
	$author$project$Api$text('hello'),
	$author$project$Api$text('voice'));
var $elm$json$Json$Decode$map6 = _Json_map6;
var $author$project$Api$herd = A7(
	$elm$json$Json$Decode$map6,
	$author$project$Api$Herd,
	$author$project$Api$text('machine'),
	A2(
		$elm$json$Json$Decode$field,
		'agents',
		$elm$json$Json$Decode$list($author$project$Api$agent)),
	A2(
		$elm$json$Json$Decode$field,
		'picked',
		$elm$json$Json$Decode$nullable($author$project$Api$dest)),
	A2(
		$elm$json$Json$Decode$field,
		'voices',
		$elm$json$Json$Decode$list(
			A3(
				$elm$json$Json$Decode$map2,
				$author$project$Api$VoiceInfo,
				A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
				$author$project$Api$text('about')))),
	$author$project$Api$text('voice'),
	$author$project$Api$text('page'));
var $elm$url$Url$Builder$int = F2(
	function (key, value) {
		return A2(
			$elm$url$Url$Builder$QueryParameter,
			$elm$url$Url$percentEncode(key),
			$elm$core$String$fromInt(value));
	});
var $elm$http$Http$jsonBody = function (value) {
	return A2(
		_Http_pair,
		'application/json',
		A2($elm$json$Json$Encode$encode, 0, value));
};
var $author$project$Api$Picked = F2(
	function (picked, voice) {
		return {cC: picked, c5: voice};
	});
var $author$project$Api$picked = A3(
	$elm$json$Json$Decode$map2,
	$author$project$Api$Picked,
	A2(
		$elm$json$Json$Decode$field,
		'picked',
		$elm$json$Json$Decode$nullable($author$project$Api$dest)),
	$author$project$Api$text('voice'));
var $author$project$Machine$Told = function (a) {
	return {$: 8, a: a};
};
var $elm$http$Http$expectBytesResponse = F2(
	function (toMsg, toResult) {
		return A3(
			_Http_expect,
			'arraybuffer',
			_Http_toDataView,
			A2($elm$core$Basics$composeR, toResult, toMsg));
	});
var $elm$http$Http$expectWhatever = function (toMsg) {
	return A2(
		$elm$http$Http$expectBytesResponse,
		toMsg,
		$elm$http$Http$resolve(
			function (_v0) {
				return $elm$core$Result$Ok(0);
			}));
};
var $author$project$Main$post = F4(
	function (model, path, params, body) {
		return $elm$http$Http$request(
			{
				bh: body,
				bl: $elm$http$Http$expectWhatever($author$project$Machine$Told),
				bo: _List_Nil,
				bt: 'POST',
				bB: $elm$core$Maybe$Just(8000),
				bC: $elm$core$Maybe$Nothing,
				a0: A3($author$project$Api$url, model.ag, path, params)
			});
	});
var $author$project$Api$Screen = F3(
	function (cols, text, status) {
		return {dv: cols, bX: status, c2: text};
	});
var $author$project$Api$screen = A4(
	$elm$json$Json$Decode$map3,
	$author$project$Api$Screen,
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, 'cols', $elm$json$Json$Decode$int),
				$elm$json$Json$Decode$succeed(80)
			])),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, 'text', $elm$json$Json$Decode$string),
				$elm$json$Json$Decode$succeed('')
			])),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, 'status', $elm$json$Json$Decode$string),
				$elm$json$Json$Decode$succeed('')
			])));
var $elm$browser$Browser$Dom$setViewportOf = _Browser_setViewportOf;
var $elm$core$Process$sleep = _Process_sleep;
var $author$project$Api$Changed = function (a) {
	return {$: 0, a: a};
};
var $author$project$Api$TalkLog = F4(
	function (cursor, items, said, last) {
		return {dx: cursor, dV: items, cp: last, er: said};
	});
var $author$project$Api$Unchanged = function (a) {
	return {$: 1, a: a};
};
var $author$project$Api$Cursor = F2(
	function (chat, at) {
		return {dn: at, dt: chat};
	});
var $author$project$Api$cursor = A3(
	$elm$json$Json$Decode$map2,
	$author$project$Api$Cursor,
	$author$project$Api$text('id'),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, 'at', $elm$json$Json$Decode$int),
				$elm$json$Json$Decode$succeed(0)
			])));
var $author$project$Api$TheAgent = 1;
var $author$project$Api$You = 0;
var $author$project$Api$LogItem = F5(
	function (speaker, text, id, late, files) {
		return {bK: files, aU: id, dX: late, ev: speaker, c2: text};
	});
var $elm$json$Json$Decode$float = _Json_decodeFloat;
var $author$project$Api$Image = 0;
var $author$project$Api$OtherFile = 3;
var $author$project$Api$Pdf = 2;
var $author$project$Api$Video = 1;
var $author$project$Api$kindNamed = function (k) {
	switch (k) {
		case 'image':
			return $elm$core$Maybe$Just(0);
		case 'video':
			return $elm$core$Maybe$Just(1);
		case 'pdf':
			return $elm$core$Maybe$Just(2);
		case 'file':
			return $elm$core$Maybe$Just(3);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $elm$core$List$head = function (list) {
	if (list.b) {
		var x = list.a;
		var xs = list.b;
		return $elm$core$Maybe$Just(x);
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $elm$core$String$toLower = _String_toLower;
var $author$project$Api$kindOf = F2(
	function (mime, name) {
		var ext = A2(
			$elm$core$Maybe$withDefault,
			'',
			$elm$core$List$head(
				$elm$core$List$reverse(
					A2(
						$elm$core$String$split,
						'.',
						$elm$core$String$toLower(name)))));
		return A2($elm$core$String$startsWith, 'image/', mime) ? 0 : (A2($elm$core$String$startsWith, 'video/', mime) ? 1 : ((mime === 'application/pdf') ? 2 : (A2(
			$elm$core$List$member,
			ext,
			_List_fromArray(
				['jpg', 'jpeg', 'png', 'gif', 'heic', 'heif', 'webp'])) ? 0 : (A2(
			$elm$core$List$member,
			ext,
			_List_fromArray(
				['mov', 'mp4', 'm4v', 'webm'])) ? 1 : ((ext === 'pdf') ? 2 : 3)))));
	});
var $elm$json$Json$Decode$maybe = function (decoder) {
	return $elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$map, $elm$core$Maybe$Just, decoder),
				$elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing)
			]));
};
var $author$project$Api$fileRef = A7(
	$elm$json$Json$Decode$map6,
	F6(
		function (id, name, kind, mime, size, seconds) {
			return {
				aU: id,
				bq: A2(
					$elm$core$Maybe$withDefault,
					A2($author$project$Api$kindOf, mime, name),
					kind),
				bS: mime,
				aH: name,
				cS: seconds,
				cW: size
			};
		}),
	$author$project$Api$text('id'),
	A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2(
				$elm$json$Json$Decode$field,
				'kind',
				A2($elm$json$Json$Decode$map, $author$project$Api$kindNamed, $elm$json$Json$Decode$string)),
				$elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing)
			])),
	$author$project$Api$text('type'),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, 'size', $elm$json$Json$Decode$int),
				$elm$json$Json$Decode$succeed(0)
			])),
	$elm$json$Json$Decode$maybe(
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2($elm$json$Json$Decode$field, 'seconds', $elm$json$Json$Decode$float),
					A2($elm$json$Json$Decode$field, 'duration', $elm$json$Json$Decode$float)
				]))));
var $author$project$Api$item = function (speaker) {
	return A5(
		$elm$json$Json$Decode$map4,
		$author$project$Api$LogItem(speaker),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2($elm$json$Json$Decode$field, 'text', $elm$json$Json$Decode$string),
					$elm$json$Json$Decode$succeed('')
				])),
		$author$project$Api$text('id'),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2($elm$json$Json$Decode$field, 'late', $elm$json$Json$Decode$bool),
					$elm$json$Json$Decode$succeed(false)
				])),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$field,
					'files',
					A2(
						$elm$json$Json$Decode$map,
						$elm$core$List$filterMap($elm$core$Basics$identity),
						$elm$json$Json$Decode$list(
							$elm$json$Json$Decode$maybe($author$project$Api$fileRef)))),
					$elm$json$Json$Decode$succeed(_List_Nil)
				])));
};
var $author$project$Api$logItem = A2(
	$elm$json$Json$Decode$andThen,
	function (kind) {
		switch (kind) {
			case 'you':
				return A2(
					$elm$json$Json$Decode$map,
					$elm$core$Maybe$Just,
					$author$project$Api$item(0));
			case 'say':
				return A2(
					$elm$json$Json$Decode$map,
					$elm$core$Maybe$Just,
					$author$project$Api$item(1));
			default:
				return $elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing);
		}
	},
	A2($elm$json$Json$Decode$field, 'kind', $elm$json$Json$Decode$string));
var $author$project$Api$talk = $elm$json$Json$Decode$oneOf(
	_List_fromArray(
		[
			A2(
			$elm$json$Json$Decode$map,
			$author$project$Api$Changed,
			A5(
				$elm$json$Json$Decode$map4,
				$author$project$Api$TalkLog,
				$author$project$Api$cursor,
				A2(
					$elm$json$Json$Decode$map,
					$elm$core$List$filterMap($elm$core$Basics$identity),
					A2(
						$elm$json$Json$Decode$field,
						'items',
						$elm$json$Json$Decode$list($author$project$Api$logItem))),
				$author$project$Api$text('said'),
				$author$project$Api$text('last'))),
			A2($elm$json$Json$Decode$map, $author$project$Api$Unchanged, $author$project$Api$cursor)
		]));
var $author$project$Main$perform = F2(
	function (model, effect) {
		switch (effect.$) {
			case 0:
				return $elm$core$Platform$Cmd$none;
			case 1:
				var id = effect.a;
				var ms = effect.b;
				return A2(
					$elm$core$Task$perform,
					function (_v1) {
						return $author$project$Machine$TimerFired(id);
					},
					$elm$core$Process$sleep(ms));
			case 2:
				return A6($author$project$Main$get, model, 'herd', _List_Nil, $author$project$Api$herd, $author$project$Machine$GotHerd, 9000);
			case 3:
				var dest = effect.a;
				var cursor = effect.b;
				return A6(
					$author$project$Main$get,
					model,
					'talk',
					A2(
						$elm$core$List$cons,
						A2(
							$elm$url$Url$Builder$string,
							't',
							$author$project$Api$terminalToString(dest.a$)),
						A2(
							$elm$core$Maybe$withDefault,
							_List_Nil,
							A2(
								$elm$core$Maybe$map,
								function (c) {
									return _List_fromArray(
										[
											A2($elm$url$Url$Builder$string, 'id', c.dt),
											A2($elm$url$Url$Builder$int, 'at', c.dn)
										]);
								},
								cursor))),
					$author$project$Api$talk,
					$author$project$Machine$GotTalk(dest.a$),
					15000);
			case 4:
				return A6($author$project$Main$get, model, 'picked', _List_Nil, $author$project$Api$picked, $author$project$Machine$GotPicked, 4000);
			case 5:
				return A6($author$project$Main$get, model, 'computers', _List_Nil, $author$project$Api$computers, $author$project$Machine$GotComputers, 5000);
			case 6:
				var dest = effect.a;
				return A4(
					$author$project$Main$post,
					model,
					'picked',
					_List_Nil,
					$elm$http$Http$jsonBody(
						$author$project$Api$destEncode(dest)));
			case 8:
				var dest = effect.a;
				return A6(
					$author$project$Main$get,
					model,
					'screen',
					_List_fromArray(
						[
							A2(
							$elm$url$Url$Builder$string,
							't',
							$author$project$Api$terminalToString(dest.a$))
						]),
					$author$project$Api$screen,
					$author$project$Machine$GotScreen(dest.a$),
					6000);
			case 10:
				var dest = effect.a;
				return A6(
					$author$project$Main$get,
					model,
					'prompt',
					_List_fromArray(
						[
							A2(
							$elm$url$Url$Builder$string,
							't',
							$author$project$Api$terminalToString(dest.a$))
						]),
					$author$project$Api$prompt,
					$author$project$Machine$GotPrompt(dest.a$),
					8000);
			case 11:
				var dest = effect.a;
				var a = effect.b;
				return $elm$http$Http$request(
					{
						bh: $elm$http$Http$jsonBody(
							$author$project$Api$answerBody(
								{dk: a.dk, aU: a.aU, a$: dest.a$})),
						bl: A2(
							$elm$http$Http$expectStringResponse,
							$author$project$Machine$GotAnswer(dest.a$),
							function (response) {
								switch (response.$) {
									case 4:
										var body = response.b;
										return A2(
											$elm$core$Result$mapError,
											A2($elm$core$Basics$composeR, $elm$json$Json$Decode$errorToString, $elm$http$Http$BadBody),
											A2($elm$json$Json$Decode$decodeString, $author$project$Api$answerReply, body));
									case 3:
										var meta = response.a;
										var body = response.b;
										return A2(
											$elm$core$Result$mapError,
											function (_v3) {
												return $elm$http$Http$BadStatus(meta.bY);
											},
											A2($elm$json$Json$Decode$decodeString, $author$project$Api$answerReply, body));
									case 1:
										return $elm$core$Result$Err($elm$http$Http$Timeout);
									case 2:
										return $elm$core$Result$Err($elm$http$Http$NetworkError);
									default:
										var u = response.a;
										return $elm$core$Result$Err(
											$elm$http$Http$BadUrl(u));
								}
							}),
						bo: _List_Nil,
						bt: 'POST',
						bB: $elm$core$Maybe$Just(30000),
						bC: $elm$core$Maybe$Nothing,
						a0: A3($author$project$Api$url, model.ag, 'answer', _List_Nil)
					});
			case 12:
				var dest = effect.a;
				return $elm$http$Http$request(
					{
						bh: $elm$http$Http$emptyBody,
						bl: A2(
							$elm$http$Http$expectStringResponse,
							$author$project$Machine$GotDoing(dest.a$),
							function (response) {
								switch (response.$) {
									case 4:
										var body = response.b;
										return A2(
											$elm$core$Result$mapError,
											A2($elm$core$Basics$composeR, $elm$json$Json$Decode$errorToString, $elm$http$Http$BadBody),
											A2($elm$json$Json$Decode$decodeString, $author$project$Api$doing, body));
									case 3:
										var meta = response.a;
										var body = response.b;
										return ((meta.bY === 404) && ($elm$core$String$trim(body) === 'not found')) ? $elm$core$Result$Ok($author$project$Api$NoDoingHere) : $elm$core$Result$Err(
											$elm$http$Http$BadStatus(meta.bY));
									case 1:
										return $elm$core$Result$Err($elm$http$Http$Timeout);
									case 2:
										return $elm$core$Result$Err($elm$http$Http$NetworkError);
									default:
										var u = response.a;
										return $elm$core$Result$Err(
											$elm$http$Http$BadUrl(u));
								}
							}),
						bo: _List_Nil,
						bt: 'GET',
						bB: $elm$core$Maybe$Just(6000),
						bC: $elm$core$Maybe$Nothing,
						a0: A3(
							$author$project$Api$url,
							model.ag,
							'doing',
							_List_fromArray(
								[
									A2(
									$elm$url$Url$Builder$string,
									't',
									$author$project$Api$terminalToString(dest.a$))
								]))
					});
			case 13:
				var dest = effect.a;
				return A6(
					$author$project$Main$get,
					model,
					'screen',
					_List_fromArray(
						[
							A2(
							$elm$url$Url$Builder$string,
							't',
							$author$project$Api$terminalToString(dest.a$))
						]),
					$author$project$Api$screen,
					$author$project$Machine$GotWorkScreen(dest.a$),
					6000);
			case 9:
				var at = effect.a;
				return A2(
					$elm$core$Task$attempt,
					function (_v6) {
						return $author$project$Machine$ViewerScrolled;
					},
					A2(
						$elm$core$Task$andThen,
						function (v) {
							return A3($elm$browser$Browser$Dom$setViewportOf, 'slides', at * v.eE.eH, 0);
						},
						A2(
							$elm$core$Task$andThen,
							function (_v5) {
								return $elm$browser$Browser$Dom$getViewportOf('slides');
							},
							$elm$core$Process$sleep(20))));
			default:
				var voice = effect.a.c5;
				var _for = effect.a.bL;
				return A4(
					$author$project$Main$post,
					model,
					'voice',
					A2(
						$elm$core$List$cons,
						A2($elm$url$Url$Builder$string, 'v', voice),
						A2(
							$elm$core$Maybe$withDefault,
							_List_Nil,
							A2(
								$elm$core$Maybe$map,
								function (t) {
									return _List_fromArray(
										[
											A2(
											$elm$url$Url$Builder$string,
											't',
											$author$project$Api$terminalToString(t))
										]);
								},
								_for))),
					$elm$http$Http$emptyBody);
		}
	});
var $author$project$Main$toHost = _Platform_outgoingPort('toHost', $elm$core$Basics$identity);
var $author$project$Main$performAll = F2(
	function (model, effects) {
		var outs = A2(
			$elm$core$List$filterMap,
			function (e) {
				if (!e.$) {
					var out = e.a;
					return $elm$core$Maybe$Just(
						$author$project$Protocol$encode(out));
				} else {
					return $elm$core$Maybe$Nothing;
				}
			},
			effects);
		return $elm$core$Platform$Cmd$batch(
			A2(
				$elm$core$List$cons,
				_Utils_eq(outs, _List_Nil) ? $elm$core$Platform$Cmd$none : $author$project$Main$toHost(
					A2($elm$json$Json$Encode$list, $elm$core$Basics$identity, outs)),
				A2(
					$elm$core$List$map,
					$author$project$Main$perform(model),
					effects)));
	});
var $author$project$Main$init = function (value) {
	var _v0 = A2($elm$json$Json$Decode$decodeValue, $author$project$Machine$flags, value);
	if (!_v0.$) {
		var flags = _v0.a;
		var _v1 = $author$project$Machine$init(flags);
		var model = _v1.a;
		var effects = _v1.b;
		return _Utils_Tuple2(
			$author$project$Main$Running(model),
			A2($author$project$Main$performAll, model, effects));
	} else {
		var e = _v0.a;
		return _Utils_Tuple2(
			$author$project$Main$Broken(
				$elm$json$Json$Decode$errorToString(e)),
			$elm$core$Platform$Cmd$none);
	}
};
var $author$project$Machine$FromHost = function (a) {
	return {$: 0, a: a};
};
var $author$project$Machine$Online = {$: 1};
var $author$project$Machine$PollDoing = {$: 63};
var $author$project$Machine$PollHerd = {$: 3};
var $author$project$Machine$PollScreen = {$: 14};
var $author$project$Machine$PollTalk = {$: 2};
var $author$project$Protocol$Unknown = function (a) {
	return {$: 22, a: a};
};
var $elm$core$Platform$Sub$batch = _Platform_batch;
var $elm$time$Time$Every = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$time$Time$State = F2(
	function (taggers, processes) {
		return {cH: processes, c1: taggers};
	});
var $elm$time$Time$init = $elm$core$Task$succeed(
	A2($elm$time$Time$State, $elm$core$Dict$empty, $elm$core$Dict$empty));
var $elm$time$Time$addMySub = F2(
	function (_v0, state) {
		var interval = _v0.a;
		var tagger = _v0.b;
		var _v1 = A2($elm$core$Dict$get, interval, state);
		if (_v1.$ === 1) {
			return A3(
				$elm$core$Dict$insert,
				interval,
				_List_fromArray(
					[tagger]),
				state);
		} else {
			var taggers = _v1.a;
			return A3(
				$elm$core$Dict$insert,
				interval,
				A2($elm$core$List$cons, tagger, taggers),
				state);
		}
	});
var $elm$core$Dict$foldl = F3(
	function (func, acc, dict) {
		foldl:
		while (true) {
			if (dict.$ === -2) {
				return acc;
			} else {
				var key = dict.b;
				var value = dict.c;
				var left = dict.d;
				var right = dict.e;
				var $temp$func = func,
					$temp$acc = A3(
					func,
					key,
					value,
					A3($elm$core$Dict$foldl, func, acc, left)),
					$temp$dict = right;
				func = $temp$func;
				acc = $temp$acc;
				dict = $temp$dict;
				continue foldl;
			}
		}
	});
var $elm$core$Dict$merge = F6(
	function (leftStep, bothStep, rightStep, leftDict, rightDict, initialResult) {
		var stepState = F3(
			function (rKey, rValue, _v0) {
				stepState:
				while (true) {
					var list = _v0.a;
					var result = _v0.b;
					if (!list.b) {
						return _Utils_Tuple2(
							list,
							A3(rightStep, rKey, rValue, result));
					} else {
						var _v2 = list.a;
						var lKey = _v2.a;
						var lValue = _v2.b;
						var rest = list.b;
						if (_Utils_cmp(lKey, rKey) < 0) {
							var $temp$rKey = rKey,
								$temp$rValue = rValue,
								$temp$_v0 = _Utils_Tuple2(
								rest,
								A3(leftStep, lKey, lValue, result));
							rKey = $temp$rKey;
							rValue = $temp$rValue;
							_v0 = $temp$_v0;
							continue stepState;
						} else {
							if (_Utils_cmp(lKey, rKey) > 0) {
								return _Utils_Tuple2(
									list,
									A3(rightStep, rKey, rValue, result));
							} else {
								return _Utils_Tuple2(
									rest,
									A4(bothStep, lKey, lValue, rValue, result));
							}
						}
					}
				}
			});
		var _v3 = A3(
			$elm$core$Dict$foldl,
			stepState,
			_Utils_Tuple2(
				$elm$core$Dict$toList(leftDict),
				initialResult),
			rightDict);
		var leftovers = _v3.a;
		var intermediateResult = _v3.b;
		return A3(
			$elm$core$List$foldl,
			F2(
				function (_v4, result) {
					var k = _v4.a;
					var v = _v4.b;
					return A3(leftStep, k, v, result);
				}),
			intermediateResult,
			leftovers);
	});
var $elm$time$Time$Name = function (a) {
	return {$: 0, a: a};
};
var $elm$time$Time$Offset = function (a) {
	return {$: 1, a: a};
};
var $elm$time$Time$setInterval = _Time_setInterval;
var $elm$time$Time$spawnHelp = F3(
	function (router, intervals, processes) {
		if (!intervals.b) {
			return $elm$core$Task$succeed(processes);
		} else {
			var interval = intervals.a;
			var rest = intervals.b;
			var spawnTimer = $elm$core$Process$spawn(
				A2(
					$elm$time$Time$setInterval,
					interval,
					A2($elm$core$Platform$sendToSelf, router, interval)));
			var spawnRest = function (id) {
				return A3(
					$elm$time$Time$spawnHelp,
					router,
					rest,
					A3($elm$core$Dict$insert, interval, id, processes));
			};
			return A2($elm$core$Task$andThen, spawnRest, spawnTimer);
		}
	});
var $elm$time$Time$onEffects = F3(
	function (router, subs, _v0) {
		var processes = _v0.cH;
		var rightStep = F3(
			function (_v6, id, _v7) {
				var spawns = _v7.a;
				var existing = _v7.b;
				var kills = _v7.c;
				return _Utils_Tuple3(
					spawns,
					existing,
					A2(
						$elm$core$Task$andThen,
						function (_v5) {
							return kills;
						},
						$elm$core$Process$kill(id)));
			});
		var newTaggers = A3($elm$core$List$foldl, $elm$time$Time$addMySub, $elm$core$Dict$empty, subs);
		var leftStep = F3(
			function (interval, taggers, _v4) {
				var spawns = _v4.a;
				var existing = _v4.b;
				var kills = _v4.c;
				return _Utils_Tuple3(
					A2($elm$core$List$cons, interval, spawns),
					existing,
					kills);
			});
		var bothStep = F4(
			function (interval, taggers, id, _v3) {
				var spawns = _v3.a;
				var existing = _v3.b;
				var kills = _v3.c;
				return _Utils_Tuple3(
					spawns,
					A3($elm$core$Dict$insert, interval, id, existing),
					kills);
			});
		var _v1 = A6(
			$elm$core$Dict$merge,
			leftStep,
			bothStep,
			rightStep,
			newTaggers,
			processes,
			_Utils_Tuple3(
				_List_Nil,
				$elm$core$Dict$empty,
				$elm$core$Task$succeed(0)));
		var spawnList = _v1.a;
		var existingDict = _v1.b;
		var killTask = _v1.c;
		return A2(
			$elm$core$Task$andThen,
			function (newProcesses) {
				return $elm$core$Task$succeed(
					A2($elm$time$Time$State, newTaggers, newProcesses));
			},
			A2(
				$elm$core$Task$andThen,
				function (_v2) {
					return A3($elm$time$Time$spawnHelp, router, spawnList, existingDict);
				},
				killTask));
	});
var $elm$time$Time$now = _Time_now($elm$time$Time$millisToPosix);
var $elm$time$Time$onSelfMsg = F3(
	function (router, interval, state) {
		var _v0 = A2($elm$core$Dict$get, interval, state.c1);
		if (_v0.$ === 1) {
			return $elm$core$Task$succeed(state);
		} else {
			var taggers = _v0.a;
			var tellTaggers = function (time) {
				return $elm$core$Task$sequence(
					A2(
						$elm$core$List$map,
						function (tagger) {
							return A2(
								$elm$core$Platform$sendToApp,
								router,
								tagger(time));
						},
						taggers));
			};
			return A2(
				$elm$core$Task$andThen,
				function (_v1) {
					return $elm$core$Task$succeed(state);
				},
				A2($elm$core$Task$andThen, tellTaggers, $elm$time$Time$now));
		}
	});
var $elm$time$Time$subMap = F2(
	function (f, _v0) {
		var interval = _v0.a;
		var tagger = _v0.b;
		return A2(
			$elm$time$Time$Every,
			interval,
			A2($elm$core$Basics$composeL, f, tagger));
	});
_Platform_effectManagers['Time'] = _Platform_createManager($elm$time$Time$init, $elm$time$Time$onEffects, $elm$time$Time$onSelfMsg, 0, $elm$time$Time$subMap);
var $elm$time$Time$subscription = _Platform_leaf('Time');
var $elm$time$Time$every = F2(
	function (interval, tagger) {
		return $elm$time$Time$subscription(
			A2($elm$time$Time$Every, interval, tagger));
	});
var $elm$json$Json$Decode$value = _Json_decodeValue;
var $author$project$Main$fromHost = _Platform_incomingPort('fromHost', $elm$json$Json$Decode$value);
var $author$project$Protocol$AudioEnded = function (a) {
	return {$: 7, a: a};
};
var $author$project$Protocol$AudioFailed = F2(
	function (a, b) {
		return {$: 8, a: a, b: b};
	});
var $author$project$Protocol$AudioStarted = F2(
	function (a, b) {
		return {$: 6, a: a, b: b};
	});
var $author$project$Protocol$AudioUnlocked = {$: 5};
var $author$project$Protocol$Copied = function (a) {
	return {$: 14, a: a};
};
var $author$project$Protocol$FeedScrolled = function (a) {
	return {$: 17, a: a};
};
var $author$project$Protocol$Pressed = {$: 15};
var $author$project$Protocol$ProbeDone = F2(
	function (a, b) {
		return {$: 12, a: a, b: b};
	});
var $author$project$Protocol$Released = function (a) {
	return {$: 16, a: a};
};
var $author$project$Protocol$SendClosed = function (a) {
	return {$: 11, a: a};
};
var $author$project$Protocol$SendEvent = F2(
	function (a, b) {
		return {$: 9, a: a, b: b};
	});
var $author$project$Protocol$SendFailed = F2(
	function (a, b) {
		return {$: 10, a: a, b: b};
	});
var $author$project$Protocol$SpeechEnded = {$: 3};
var $author$project$Protocol$SpeechError = function (a) {
	return {$: 4, a: a};
};
var $author$project$Protocol$SpeechRestarted = {$: 2};
var $author$project$Protocol$SpeechStarted = {$: 0};
var $author$project$Protocol$SpeechWords = function (a) {
	return {$: 1, a: a};
};
var $author$project$Protocol$TailscaleOff = function (a) {
	return {$: 18, a: a};
};
var $author$project$Protocol$UploadDone = F2(
	function (a, b) {
		return {$: 20, a: a, b: b};
	});
var $author$project$Protocol$UploadFailed = F2(
	function (a, b) {
		return {$: 21, a: a, b: b};
	});
var $author$project$Protocol$UploadProgress = F2(
	function (a, b) {
		return {$: 19, a: a, b: b};
	});
var $author$project$Protocol$Visible = function (a) {
	return {$: 13, a: a};
};
var $author$project$Protocol$CouldntLoad = 1;
var $author$project$Protocol$CouldntPlay = 2;
var $author$project$Protocol$Locked = 0;
var $author$project$Protocol$audioProblem = function (why) {
	switch (why) {
		case 'locked':
			return 0;
		case 'load':
			return 1;
		default:
			return 2;
	}
};
var $elm$core$Basics$clamp = F3(
	function (low, high, number) {
		return (_Utils_cmp(number, low) < 0) ? low : ((_Utils_cmp(number, high) > 0) ? high : number);
	});
var $author$project$Api$Done = {$: 9};
var $author$project$Api$Elsewhere = {$: 1};
var $author$project$Api$End = {$: 10};
var $author$project$Api$Failure = function (a) {
	return {$: 8, a: a};
};
var $author$project$Api$Other = function (a) {
	return {$: 11, a: a};
};
var $author$project$Api$Queued = {$: 2};
var $author$project$Api$Sent = {$: 0};
var $author$project$Api$Set = function (a) {
	return {$: 7, a: a};
};
var $author$project$Api$Switch = F2(
	function (a, b) {
		return {$: 6, a: a, b: b};
	});
var $author$project$Api$TalkBackSetting = function (a) {
	return {$: 0, a: a};
};
var $author$project$Api$Text = function (a) {
	return {$: 5, a: a};
};
var $author$project$Api$Thinking = {$: 3};
var $author$project$Api$Tool = function (a) {
	return {$: 4, a: a};
};
var $author$project$Api$UpdatesSetting = function (a) {
	return {$: 1, a: a};
};
var $author$project$Api$sendEvent = A2(
	$elm$json$Json$Decode$andThen,
	function (ev) {
		switch (ev) {
			case 'sent':
				return $elm$json$Json$Decode$succeed($author$project$Api$Sent);
			case 'elsewhere':
				return $elm$json$Json$Decode$succeed($author$project$Api$Elsewhere);
			case 'queued':
				return $elm$json$Json$Decode$succeed($author$project$Api$Queued);
			case 'thinking':
				return $elm$json$Json$Decode$succeed($author$project$Api$Thinking);
			case 'tool':
				return A2(
					$elm$json$Json$Decode$map,
					$author$project$Api$Tool,
					$author$project$Api$text('text'));
			case 'text':
				return A2(
					$elm$json$Json$Decode$map,
					$author$project$Api$Text,
					$author$project$Api$text('text'));
			case 'switch':
				return A2(
					$elm$json$Json$Decode$field,
					'to',
					A3(
						$elm$json$Json$Decode$map2,
						$author$project$Api$Switch,
						$author$project$Api$dest,
						$author$project$Api$text('hello')));
			case 'set':
				return A3(
					$elm$json$Json$Decode$map2,
					F2(
						function (what, on) {
							return (what === 'conversation') ? $author$project$Api$Set(
								$author$project$Api$TalkBackSetting(on)) : ((what === 'updates') ? $author$project$Api$Set(
								$author$project$Api$UpdatesSetting(on)) : $author$project$Api$Other('set ' + what));
						}),
					$author$project$Api$text('what'),
					A2($elm$json$Json$Decode$field, 'to', $elm$json$Json$Decode$bool));
			case 'error':
				return A2(
					$elm$json$Json$Decode$map,
					$author$project$Api$Failure,
					$author$project$Api$text('text'));
			case 'done':
				return $elm$json$Json$Decode$succeed($author$project$Api$Done);
			case 'end':
				return $elm$json$Json$Decode$succeed($author$project$Api$End);
			default:
				var other = ev;
				return $elm$json$Json$Decode$succeed(
					$author$project$Api$Other(other));
		}
	},
	A2($elm$json$Json$Decode$field, 'ev', $elm$json$Json$Decode$string));
var $author$project$Protocol$CantListenHere = {$: 5};
var $author$project$Protocol$CouldntStart = {$: 6};
var $author$project$Protocol$MicBlocked = {$: 0};
var $author$project$Protocol$NoInternet = {$: 3};
var $author$project$Protocol$NoMic = {$: 2};
var $author$project$Protocol$NoSpeechYet = {$: 4};
var $author$project$Protocol$OtherSpeechProblem = function (a) {
	return {$: 7, a: a};
};
var $author$project$Protocol$SpeechOff = {$: 1};
var $author$project$Protocol$speechProblem = function (code) {
	switch (code) {
		case 'not-allowed':
			return $author$project$Protocol$MicBlocked;
		case 'service-not-allowed':
			return $author$project$Protocol$SpeechOff;
		case 'audio-capture':
			return $author$project$Protocol$NoMic;
		case 'network':
			return $author$project$Protocol$NoInternet;
		case 'no-speech':
			return $author$project$Protocol$NoSpeechYet;
		case 'unsupported':
			return $author$project$Protocol$CantListenHere;
		case 'start-failed':
			return $author$project$Protocol$CouldntStart;
		default:
			var other = code;
			return $author$project$Protocol$OtherSpeechProblem(other);
	}
};
var $author$project$Protocol$message = function (t) {
	switch (t) {
		case 'speech.started':
			return $elm$json$Json$Decode$succeed($author$project$Protocol$SpeechStarted);
		case 'speech.words':
			return A2(
				$elm$json$Json$Decode$map,
				$author$project$Protocol$SpeechWords,
				A2(
					$elm$json$Json$Decode$field,
					'pieces',
					$elm$json$Json$Decode$list($elm$json$Json$Decode$string)));
		case 'speech.restarted':
			return $elm$json$Json$Decode$succeed($author$project$Protocol$SpeechRestarted);
		case 'speech.ended':
			return $elm$json$Json$Decode$succeed($author$project$Protocol$SpeechEnded);
		case 'speech.error':
			return A2(
				$elm$json$Json$Decode$map,
				A2($elm$core$Basics$composeR, $author$project$Protocol$speechProblem, $author$project$Protocol$SpeechError),
				A2($elm$json$Json$Decode$field, 'code', $elm$json$Json$Decode$string));
		case 'audio.unlocked':
			return $elm$json$Json$Decode$succeed($author$project$Protocol$AudioUnlocked);
		case 'audio.started':
			return A3(
				$elm$json$Json$Decode$map2,
				$author$project$Protocol$AudioStarted,
				A2($elm$json$Json$Decode$field, 'clip', $elm$json$Json$Decode$int),
				A2(
					$elm$json$Json$Decode$field,
					'seconds',
					$elm$json$Json$Decode$nullable($elm$json$Json$Decode$float)));
		case 'audio.ended':
			return A2(
				$elm$json$Json$Decode$map,
				$author$project$Protocol$AudioEnded,
				A2($elm$json$Json$Decode$field, 'clip', $elm$json$Json$Decode$int));
		case 'audio.failed':
			return A3(
				$elm$json$Json$Decode$map2,
				$author$project$Protocol$AudioFailed,
				A2($elm$json$Json$Decode$field, 'clip', $elm$json$Json$Decode$int),
				A2(
					$elm$json$Json$Decode$field,
					'why',
					A2($elm$json$Json$Decode$map, $author$project$Protocol$audioProblem, $elm$json$Json$Decode$string)));
		case 'send.event':
			return A3(
				$elm$json$Json$Decode$map2,
				$author$project$Protocol$SendEvent,
				A2($elm$json$Json$Decode$field, 'stream', $elm$json$Json$Decode$int),
				A2($elm$json$Json$Decode$field, 'event', $author$project$Api$sendEvent));
		case 'send.failed':
			return A3(
				$elm$json$Json$Decode$map2,
				$author$project$Protocol$SendFailed,
				A2($elm$json$Json$Decode$field, 'stream', $elm$json$Json$Decode$int),
				A2(
					$elm$json$Json$Decode$field,
					'status',
					$elm$json$Json$Decode$nullable($elm$json$Json$Decode$int)));
		case 'send.closed':
			return A2(
				$elm$json$Json$Decode$map,
				$author$project$Protocol$SendClosed,
				A2($elm$json$Json$Decode$field, 'stream', $elm$json$Json$Decode$int));
		case 'probe.done':
			return A3(
				$elm$json$Json$Decode$map2,
				$author$project$Protocol$ProbeDone,
				A2($elm$json$Json$Decode$field, 'probe', $elm$json$Json$Decode$int),
				A2($elm$json$Json$Decode$field, 'ok', $elm$json$Json$Decode$bool));
		case 'visible':
			return A2(
				$elm$json$Json$Decode$map,
				$author$project$Protocol$Visible,
				A2($elm$json$Json$Decode$field, 'visible', $elm$json$Json$Decode$bool));
		case 'copied':
			return A2(
				$elm$json$Json$Decode$map,
				$author$project$Protocol$Copied,
				A2($elm$json$Json$Decode$field, 'ok', $elm$json$Json$Decode$bool));
		case 'press.down':
			return $elm$json$Json$Decode$succeed($author$project$Protocol$Pressed);
		case 'press.up':
			return A2(
				$elm$json$Json$Decode$map,
				$author$project$Protocol$Released,
				$elm$json$Json$Decode$maybe(
					A2($elm$json$Json$Decode$field, 'ms', $elm$json$Json$Decode$int)));
		case 'feed.scrolled':
			return A2(
				$elm$json$Json$Decode$map,
				$author$project$Protocol$FeedScrolled,
				A2($elm$json$Json$Decode$field, 'bottom', $elm$json$Json$Decode$bool));
		case 'tailscale':
			return A2(
				$elm$json$Json$Decode$map,
				$author$project$Protocol$TailscaleOff,
				A2($elm$json$Json$Decode$field, 'off', $elm$json$Json$Decode$bool));
		case 'upload.progress':
			return A3(
				$elm$json$Json$Decode$map2,
				$author$project$Protocol$UploadProgress,
				A2($elm$json$Json$Decode$field, 'id', $elm$json$Json$Decode$int),
				A2(
					$elm$json$Json$Decode$map,
					A2($elm$core$Basics$clamp, 0, 1),
					A2($elm$json$Json$Decode$field, 'part', $elm$json$Json$Decode$float)));
		case 'upload.done':
			return A3(
				$elm$json$Json$Decode$map2,
				$author$project$Protocol$UploadDone,
				A2($elm$json$Json$Decode$field, 'id', $elm$json$Json$Decode$int),
				A2($elm$json$Json$Decode$field, 'file', $author$project$Api$fileRef));
		case 'upload.failed':
			return A3(
				$elm$json$Json$Decode$map2,
				$author$project$Protocol$UploadFailed,
				A2($elm$json$Json$Decode$field, 'id', $elm$json$Json$Decode$int),
				$elm$json$Json$Decode$oneOf(
					_List_fromArray(
						[
							A2($elm$json$Json$Decode$field, 'why', $elm$json$Json$Decode$string),
							$elm$json$Json$Decode$succeed('')
						])));
		default:
			var other = t;
			return $elm$json$Json$Decode$succeed(
				$author$project$Protocol$Unknown(other));
	}
};
var $author$project$Protocol$incoming = A2(
	$elm$json$Json$Decode$andThen,
	$author$project$Protocol$message,
	A2($elm$json$Json$Decode$field, 't', $elm$json$Json$Decode$string));
var $author$project$Machine$destOf = function (model) {
	var _v0 = model.e;
	if (_v0.$ === 1) {
		var d = _v0.a;
		return $elm$core$Maybe$Just(d);
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Machine$agentWorking = function (model) {
	var _v0 = _Utils_Tuple2(
		$author$project$Machine$destOf(model),
		model.T);
	if ((!_v0.a.$) && (!_v0.b.$)) {
		var d = _v0.a.a;
		var l = _v0.b.a;
		return _Utils_eq(l.a$, d.a$) && l.eJ;
	} else {
		return false;
	}
};
var $author$project$Machine$working = function (model) {
	var _v0 = _Utils_Tuple3(model.c5, model.h, model.a);
	if (_v0.a.$ === 1) {
		return false;
	} else {
		if (_v0.b.$ === 1) {
			var _v1 = _v0.a;
			return true;
		} else {
			if (_v0.c.$ === 4) {
				var _v2 = _v0.a;
				var s = _v0.c.a;
				return s.bQ;
			} else {
				return false;
			}
		}
	}
};
var $author$project$Machine$lookingAtWork = function (model) {
	return (!_Utils_eq(
		$author$project$Machine$destOf(model),
		$elm$core$Maybe$Nothing)) && ((!$author$project$Machine$working(model)) && ($author$project$Machine$agentWorking(model) || ((!_Utils_eq(model.I, $author$project$Machine$NoWork)) || (!_Utils_eq(model.aq, $elm$core$Maybe$Nothing)))));
};
var $elm$core$Platform$Sub$none = $elm$core$Platform$Sub$batch(_List_Nil);
var $elm$core$Result$withDefault = F2(
	function (def, result) {
		if (!result.$) {
			var a = result.a;
			return a;
		} else {
			return def;
		}
	});
var $author$project$Main$subscriptions = function (model) {
	if (!model.$) {
		var m = model.a;
		return $elm$core$Platform$Sub$batch(
			_List_fromArray(
				[
					$author$project$Main$fromHost(
					A2(
						$elm$core$Basics$composeR,
						$elm$json$Json$Decode$decodeValue($author$project$Protocol$incoming),
						A2(
							$elm$core$Basics$composeR,
							$elm$core$Result$withDefault(
								$author$project$Protocol$Unknown('undecodable')),
							$author$project$Machine$FromHost))),
					function () {
					var _v1 = m.bF;
					if (!_v1) {
						return $elm$core$Platform$Sub$batch(
							_List_fromArray(
								[
									function () {
									var _v2 = m.an;
									if (_v2.$ === 1) {
										return A2(
											$elm$time$Time$every,
											1000,
											function (_v3) {
												return $author$project$Machine$PollScreen;
											});
									} else {
										return $elm$core$Platform$Sub$none;
									}
								}(),
									A2(
									$elm$time$Time$every,
									2000,
									function (_v4) {
										return $author$project$Machine$PollTalk;
									}),
									$author$project$Machine$lookingAtWork(m) ? A2(
									$elm$time$Time$every,
									2000,
									function (_v5) {
										return $author$project$Machine$PollDoing;
									}) : $elm$core$Platform$Sub$none,
									A2(
									$elm$time$Time$every,
									_Utils_eq(m.w, $author$project$Machine$Online) ? 10000 : 4000,
									function (_v6) {
										return $author$project$Machine$PollHerd;
									})
								]));
					} else {
						return $elm$core$Platform$Sub$none;
					}
				}()
				]));
	} else {
		return $elm$core$Platform$Sub$none;
	}
};
var $author$project$Machine$Offline = function (a) {
	return {$: 2, a: a};
};
var $author$project$Protocol$TailscaleCheck = {$: 22};
var $author$project$Machine$Unreachable = 0;
var $author$project$Machine$when = F2(
	function (yes, xs) {
		return yes ? xs : _List_Nil;
	});
var $author$project$Machine$lookAtTailscale = F3(
	function (msg, before, after) {
		var failedLook = function () {
			if ((msg.$ === 4) && (msg.a.$ === 1)) {
				return true;
			} else {
				return false;
			}
		}();
		return A2(
			$author$project$Machine$when,
			after.aj && (_Utils_eq(
				after.w,
				$author$project$Machine$Offline(0)) && (failedLook || (!_Utils_eq(before.w, after.w)))),
			_List_fromArray(
				[
					$author$project$Machine$Host($author$project$Protocol$TailscaleCheck)
				]));
	});
var $author$project$Machine$talking = function (turn) {
	switch (turn.$) {
		case 1:
			return true;
		case 2:
			return true;
		case 3:
			return true;
		default:
			return false;
	}
};
var $author$project$Machine$pinned = F3(
	function (msg, before, after) {
		var startedTalking = (!$author$project$Machine$talking(before.a)) && $author$project$Machine$talking(after.a);
		var scrolled = function () {
			if ((!msg.$) && (msg.a.$ === 17)) {
				return true;
			} else {
				return false;
			}
		}();
		var going = function (turn) {
			switch (turn.$) {
				case 2:
					return true;
				case 4:
					return true;
				default:
					return false;
			}
		};
		var sent = (!going(before.a)) && going(after.a);
		return (startedTalking || (sent || (!_Utils_eq(
			$author$project$Machine$destOf(before),
			$author$project$Machine$destOf(after))))) ? _Utils_Tuple2(
			_Utils_update(
				after,
				{aE: true}),
			_List_fromArray(
				[
					$author$project$Machine$Host(
					$author$project$Protocol$Follow(true))
				])) : ((scrolled && (!_Utils_eq(before.aE, after.aE))) ? _Utils_Tuple2(
			after,
			_List_fromArray(
				[
					$author$project$Machine$Host(
					$author$project$Protocol$Follow(after.aE))
				])) : _Utils_Tuple2(after, _List_Nil));
	});
var $author$project$Protocol$Awake = function (a) {
	return {$: 16, a: a};
};
var $author$project$Protocol$Store = F2(
	function (a, b) {
		return {$: 11, a: a, b: b};
	});
var $author$project$Machine$busy = function (model) {
	return (!(!$author$project$Machine$circle(model))) || (!_Utils_eq(model.a, $author$project$Machine$Idle));
};
var $elm$core$List$append = F2(
	function (xs, ys) {
		if (!ys.b) {
			return xs;
		} else {
			return A3($elm$core$List$foldr, $elm$core$List$cons, ys, xs);
		}
	});
var $elm$core$List$concat = function (lists) {
	return A3($elm$core$List$foldr, $elm$core$List$append, _List_Nil, lists);
};
var $elm$url$Url$addPort = F2(
	function (maybePort, starter) {
		if (maybePort.$ === 1) {
			return starter;
		} else {
			var port_ = maybePort.a;
			return starter + (':' + $elm$core$String$fromInt(port_));
		}
	});
var $elm$url$Url$addPrefixed = F3(
	function (prefix, maybeSegment, starter) {
		if (maybeSegment.$ === 1) {
			return starter;
		} else {
			var segment = maybeSegment.a;
			return _Utils_ap(
				starter,
				_Utils_ap(prefix, segment));
		}
	});
var $elm$url$Url$toString = function (url) {
	var http = function () {
		var _v0 = url.cI;
		if (!_v0) {
			return 'http://';
		} else {
			return 'https://';
		}
	}();
	return A3(
		$elm$url$Url$addPrefixed,
		'#',
		url.ch,
		A3(
			$elm$url$Url$addPrefixed,
			'?',
			url.cJ,
			_Utils_ap(
				A2(
					$elm$url$Url$addPort,
					url.cE,
					_Utils_ap(http, url.bp)),
				url.bu)));
};
var $author$project$Api$linkToString = function (_v0) {
	var u = _v0;
	return $elm$url$Url$toString(u);
};
var $elm$core$List$filter = F2(
	function (isGood, list) {
		return A3(
			$elm$core$List$foldr,
			F2(
				function (x, xs) {
					return isGood(x) ? A2($elm$core$List$cons, x, xs) : xs;
				}),
			_List_Nil,
			list);
	});
var $elm$core$String$filter = _String_filter;
var $elm$core$String$words = _String_words;
var $author$project$Machine$joinHeard = function (pieces) {
	var key = function (t) {
		return A2(
			$elm$core$String$join,
			' ',
			$elm$core$String$words(
				A2(
					$elm$core$String$filter,
					function (c) {
						return $elm$core$Char$isAlphaNum(c) || (c === ' ');
					},
					$elm$core$String$toLower(t))));
	};
	var starts = F2(
		function (t, u) {
			return A2(
				$elm$core$String$startsWith,
				key(u) + ' ',
				key(t) + ' ');
		});
	var add = F2(
		function (piece, out) {
			if ((!_Utils_eq(out, _List_Nil)) && A2(
				starts,
				piece,
				A2(
					$elm$core$String$join,
					' ',
					$elm$core$List$reverse(out)))) {
				return _List_fromArray(
					[piece]);
			} else {
				if (out.b) {
					var last = out.a;
					var rest = out.b;
					return A2(starts, piece, last) ? A2($elm$core$List$cons, piece, rest) : A2($elm$core$List$cons, piece, out);
				} else {
					return _List_fromArray(
						[piece]);
				}
			}
		});
	return A2(
		$elm$core$String$join,
		' ',
		$elm$core$List$reverse(
			A3(
				$elm$core$List$foldl,
				add,
				_List_Nil,
				A2(
					$elm$core$List$filter,
					$elm$core$Basics$neq(''),
					A2($elm$core$List$map, $elm$core$String$trim, pieces)))));
};
var $author$project$Machine$wordsOf = function (heard) {
	return $elm$core$String$trim(
		A2(
			$elm$core$String$join,
			' ',
			A2(
				$elm$core$List$filter,
				$elm$core$Basics$neq(''),
				_List_fromArray(
					[
						heard.aD,
						$author$project$Machine$joinHeard(heard.m)
					]))));
};
var $author$project$Machine$draftOf = function (turn) {
	switch (turn.$) {
		case 1:
			var l = turn.a;
			return $author$project$Machine$wordsOf(l.c);
		case 2:
			var f = turn.a;
			return $author$project$Machine$wordsOf(f.c);
		case 3:
			var f = turn.a;
			return f.Y;
		case 4:
			var s = turn.a;
			return s.eI;
		case 5:
			var f = turn.a;
			return f.eI;
		default:
			return '';
	}
};
var $author$project$Machine$unsent = function (model) {
	return A2(
		$elm$core$String$join,
		' ',
		A2(
			$elm$core$List$filter,
			$elm$core$Basics$neq(''),
			A2(
				$elm$core$List$map,
				$elm$core$String$trim,
				_List_fromArray(
					[
						$author$project$Machine$draftOf(model.a),
						model.l
					]))));
};
var $author$project$Machine$remember = F2(
	function (before, after) {
		return $elm$core$List$concat(
			_List_fromArray(
				[
					A2(
					$author$project$Machine$when,
					!_Utils_eq(
						$author$project$Machine$unsent(before),
						$author$project$Machine$unsent(after)),
					_List_fromArray(
						[
							$author$project$Machine$Host(
							A2(
								$author$project$Protocol$Store,
								'draft',
								$elm$json$Json$Encode$string(
									$author$project$Machine$unsent(after))))
						])),
					A2(
					$author$project$Machine$when,
					!_Utils_eq(before.z, after.z),
					_List_fromArray(
						[
							$author$project$Machine$Host(
							A2(
								$author$project$Protocol$Store,
								'talkBack',
								$elm$json$Json$Encode$bool(!after.z)))
						])),
					A2(
					$author$project$Machine$when,
					!_Utils_eq(
						$author$project$Machine$destOf(before),
						$author$project$Machine$destOf(after)),
					_List_fromArray(
						[
							$author$project$Machine$Host(
							A2(
								$author$project$Protocol$Store,
								'dest',
								A2(
									$elm$core$Maybe$withDefault,
									$elm$json$Json$Encode$null,
									A2(
										$elm$core$Maybe$map,
										$author$project$Api$destEncode,
										$author$project$Machine$destOf(after)))))
						])),
					A2(
					$author$project$Machine$when,
					!_Utils_eq(before.dw, after.dw),
					_List_fromArray(
						[
							$author$project$Machine$Host(
							A2(
								$author$project$Protocol$Store,
								'computers',
								A2(
									$elm$json$Json$Encode$list,
									function (c) {
										return $elm$json$Json$Encode$object(
											_List_fromArray(
												[
													_Utils_Tuple2(
													'name',
													$elm$json$Json$Encode$string(c.aH)),
													_Utils_Tuple2(
													'link',
													$elm$json$Json$Encode$string(
														$author$project$Api$linkToString(c.d$)))
												]));
									},
									after.dw)))
						])),
					A2(
					$author$project$Machine$when,
					!_Utils_eq(
						$author$project$Machine$busy(before),
						$author$project$Machine$busy(after)),
					_List_fromArray(
						[
							$author$project$Machine$Host(
							$author$project$Protocol$Awake(
								$author$project$Machine$busy(after)))
						])),
					A2(
					$author$project$Machine$when,
					!_Utils_eq(
						$author$project$Machine$lasso(before),
						$author$project$Machine$lasso(after)),
					_List_fromArray(
						[
							$author$project$Machine$Host(
							$author$project$Protocol$Lasso(
								$author$project$Machine$lasso(after)))
						]))
				]));
	});
var $author$project$Machine$Timer = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Machine$answering = function (exchange) {
	if (exchange.$ === 1) {
		return true;
	} else {
		return false;
	}
};
var $author$project$Machine$Busy = {$: 1};
var $author$project$Machine$WorkDone = function (a) {
	return {$: 2, a: a};
};
var $author$project$Machine$fresh = function (model) {
	return _Utils_Tuple2(
		model.ab,
		_Utils_update(
			model,
			{ab: model.ab + 1}));
};
var $author$project$Machine$limits = {bG: 300000, bH: 20000, bI: 120000, b7: 5000, b9: 1500, cg: 60000, bN: 300, cq: 1500, cr: 450, cs: 5000, n: 7000, cF: 8000, cU: 10000, c7: 1500, c8: 300, c9: 260, da: 15000, db: 1500};
var $author$project$Machine$matchKey = function (text) {
	return A2(
		$elm$core$String$left,
		200,
		A2(
			$elm$core$String$filter,
			$elm$core$Char$isAlphaNum,
			$elm$core$String$toLower(text)));
};
var $author$project$Machine$isYours = F3(
	function (text, count, i) {
		return (!i.ev) && (_Utils_eq(
			$author$project$Machine$matchKey(i.c2),
			$author$project$Machine$matchKey(text)) && _Utils_eq(
			$elm$core$List$length(i.bK),
			count));
	});
var $author$project$Machine$countYou = F3(
	function (text, count, items) {
		return $elm$core$List$length(
			A2(
				$elm$core$List$filter,
				A2($author$project$Machine$isYours, text, count),
				items));
	});
var $author$project$Machine$logItems = function (current) {
	if (current.$ === 1) {
		var log = current.b.x;
		if (log.$ === 1) {
			var l = log.a;
			return l.dV;
		} else {
			return _List_Nil;
		}
	} else {
		return _List_Nil;
	}
};
var $author$project$Machine$upOf = function (a) {
	var _v0 = a.aM;
	if (_v0.$ === 1) {
		var ref = _v0.a;
		return $elm$core$Maybe$Just(ref);
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Machine$ownCopy = F2(
	function (model, ref) {
		return {
			K: A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.K;
				},
				$elm$core$List$head(
					A2(
						$elm$core$List$filter,
						function (a) {
							return _Utils_eq(
								A2(
									$elm$core$Maybe$map,
									function ($) {
										return $.aU;
									},
									$author$project$Machine$upOf(a)),
								$elm$core$Maybe$Just(ref.aU));
						},
						_Utils_ap(model.i, model.bc)))),
			ax: ref
		};
	});
var $author$project$Machine$shown = function (model) {
	var _v0 = model.e;
	if (!_v0.$) {
		return _List_Nil;
	} else {
		var d = _v0.a;
		var c = _v0.b;
		var files = $elm$core$List$map(
			$author$project$Machine$ownCopy(model));
		var fromLog = function () {
			var _v3 = c.x;
			if (_v3.$ === 1) {
				var l = _v3.a;
				return (_Utils_eq(l.dV, _List_Nil) && (l.er !== '')) ? _List_fromArray(
					[
						{bK: _List_Nil, u: false, F: false, ev: 1, c2: l.er}
					]) : A2(
					$elm$core$List$map,
					function (i) {
						return {
							bK: files(i.bK),
							u: false,
							F: false,
							ev: i.ev,
							c2: i.c2
						};
					},
					l.dV);
			} else {
				return _List_Nil;
			}
		}();
		var fromMine = A2(
			$elm$core$List$map,
			function (m) {
				switch (m.$) {
					case 0:
						var w = m.a;
						return {
							bK: files(w.bK),
							u: true,
							F: false,
							ev: 0,
							c2: w.c2
						};
					case 1:
						var a = m.a;
						return {bK: _List_Nil, u: true, F: false, ev: 1, c2: a.c2};
					default:
						var t = m.a;
						return {bK: _List_Nil, u: true, F: true, ev: 1, c2: t};
				}
			},
			c.u);
		var onTheWay = function () {
			var _v1 = model.a;
			if (_v1.$ === 4) {
				var s = _v1.a;
				return (_Utils_eq(s.ai.a$, d.a$) && (_Utils_cmp(
					A3(
						$author$project$Machine$countYou,
						s.eI,
						$elm$core$List$length(s.bK),
						$author$project$Machine$logItems(model.e)),
					s.Q) < 1)) ? _List_fromArray(
					[
						{
						bK: files(s.bK),
						u: true,
						F: false,
						ev: 0,
						c2: s.eI
					}
					]) : _List_Nil;
			} else {
				return _List_Nil;
			}
		}();
		return _Utils_ap(
			fromLog,
			_Utils_ap(fromMine, onTheWay));
	}
};
var $author$project$Machine$replied = function (model) {
	var _v0 = $elm$core$List$reverse(
		$author$project$Machine$shown(model));
	if (_v0.b) {
		var last = _v0.a;
		return last.ev === 1;
	} else {
		return false;
	}
};
var $author$project$Machine$wantsCard = function (model) {
	return $author$project$Machine$agentWorking(model) && ((!$author$project$Machine$working(model)) && $author$project$Machine$replied(model));
};
var $author$project$Machine$cardStep = function (model) {
	var want = $author$project$Machine$wantsCard(model);
	var _v0 = model.I;
	switch (_v0.$) {
		case 1:
			if (want) {
				return _Utils_Tuple2(model, _List_Nil);
			} else {
				if ((!$author$project$Machine$agentWorking(model)) && ((!$author$project$Machine$working(model)) && $author$project$Machine$replied(model))) {
					var _v1 = $author$project$Machine$fresh(model);
					var t = _v1.a;
					var m = _v1.b;
					return _Utils_Tuple2(
						_Utils_update(
							m,
							{
								I: $author$project$Machine$WorkDone(t)
							}),
						_List_fromArray(
							[
								A2($author$project$Machine$Timer, t, $author$project$Machine$limits.c7)
							]));
				} else {
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{I: $author$project$Machine$NoWork}),
						_List_Nil);
				}
			}
		case 0:
			return want ? _Utils_Tuple2(
				_Utils_update(
					model,
					{I: $author$project$Machine$Busy}),
				_List_Nil) : _Utils_Tuple2(model, _List_Nil);
		default:
			return want ? _Utils_Tuple2(
				_Utils_update(
					model,
					{I: $author$project$Machine$Busy}),
				_List_Nil) : ($author$project$Machine$working(model) ? _Utils_Tuple2(
				_Utils_update(
					model,
					{I: $author$project$Machine$NoWork}),
				_List_Nil) : _Utils_Tuple2(model, _List_Nil));
	}
};
var $author$project$Machine$fromHerd = function (model) {
	var _v0 = _Utils_Tuple2(
		$author$project$Machine$destOf(model),
		model.r);
	if ((!_v0.a.$) && (!_v0.b.$)) {
		var d = _v0.a.a;
		var h = _v0.b.a;
		return A2(
			$elm$core$Maybe$map,
			function (a) {
				return {
					bn: false,
					d_: A2(
						$elm$core$Maybe$withDefault,
						'',
						A2(
							$elm$core$Maybe$map,
							function ($) {
								return $.d_;
							},
							A2(
								$elm$core$Maybe$andThen,
								function (l) {
									return _Utils_eq(l.a$, d.a$) ? $elm$core$Maybe$Just(l) : $elm$core$Maybe$Nothing;
								},
								model.T))),
					a$: d.a$,
					eJ: !a.bX
				};
			},
			$elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (a) {
						return _Utils_eq(a.cc.a$, d.a$);
					},
					h.di)));
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Machine$settleWork = F3(
	function (msg, before, after) {
		var ended = $author$project$Machine$answering(before.h) && (!$author$project$Machine$answering(after.h));
		var _v0 = function () {
			if (ended) {
				var _v1 = $author$project$Machine$fresh(after);
				var t = _v1.a;
				var m = _v1.b;
				return _Utils_Tuple2(
					_Utils_update(
						m,
						{
							T: $elm$core$Maybe$Nothing,
							aq: $elm$core$Maybe$Nothing,
							am: $elm$core$Maybe$Just(t)
						}),
					_List_fromArray(
						[
							A2($author$project$Machine$Timer, t, $author$project$Machine$limits.db)
						]));
			} else {
				return _Utils_Tuple2(after, _List_Nil);
			}
		}();
		var a1 = _v0.a;
		var fx1 = _v0.b;
		var a2 = (!_Utils_eq(
			$author$project$Machine$destOf(before),
			$author$project$Machine$destOf(a1))) ? _Utils_update(
			a1,
			{
				T: $author$project$Machine$fromHerd(a1),
				I: $author$project$Machine$NoWork
			}) : a1;
		var a3 = function () {
			if ((msg.$ === 4) && (!msg.a.$)) {
				return (_Utils_eq(a2.am, $elm$core$Maybe$Nothing) && (!A2(
					$elm$core$Maybe$withDefault,
					false,
					A2(
						$elm$core$Maybe$map,
						function ($) {
							return $.bn;
						},
						a2.T)))) ? _Utils_update(
					a2,
					{
						T: $author$project$Machine$fromHerd(a2)
					}) : a2;
			} else {
				return a2;
			}
		}();
		var _v2 = $author$project$Machine$cardStep(a3);
		var a4 = _v2.a;
		var fx4 = _v2.b;
		return _Utils_Tuple2(
			a4,
			_Utils_ap(fx1, fx4));
	});
var $author$project$Machine$AnswerSendTicks = {$: 58};
var $author$project$Machine$AnswerSheet = function (a) {
	return {$: 4, a: a};
};
var $author$project$Machine$AskComputers = {$: 5};
var $author$project$Machine$AskScreen = function (a) {
	return {$: 8, a: a};
};
var $author$project$Protocol$AudioStop = {$: 6};
var $author$project$Protocol$AudioUnlock = {$: 3};
var $author$project$Protocol$Back = 2;
var $author$project$Machine$Checking = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Machine$Choosing = {$: 0};
var $author$project$Machine$ConnectionLost = {$: 3};
var $author$project$Protocol$Copy = function (a) {
	return {$: 8, a: a};
};
var $author$project$Machine$CouldntReach = function (a) {
	return {$: 2, a: a};
};
var $author$project$Protocol$DemoLeave = {$: 18};
var $author$project$Protocol$EditFocus = {$: 9};
var $author$project$Machine$Failed = function (a) {
	return {$: 5, a: a};
};
var $author$project$Protocol$FileOpen = function (a) {
	return {$: 26, a: a};
};
var $author$project$Protocol$FileShare = function (a) {
	return {$: 27, a: a};
};
var $author$project$Machine$Finishing = function (a) {
	return {$: 2, a: a};
};
var $author$project$Protocol$Forget = function (a) {
	return {$: 21, a: a};
};
var $author$project$Protocol$Go = function (a) {
	return {$: 15, a: a};
};
var $author$project$Protocol$Haptic = function (a) {
	return {$: 7, a: a};
};
var $author$project$Machine$Hidden = 1;
var $author$project$Machine$Holding = {$: 1};
var $author$project$Protocol$Light = 5;
var $author$project$Machine$LinkNoLongerWorks = {$: 4};
var $author$project$Machine$LinkRevoked = 1;
var $author$project$Machine$Listening = function (a) {
	return {$: 1, a: a};
};
var $author$project$Machine$NoAnswerFromComputer = {$: 2};
var $author$project$Machine$NotUploaded = function (a) {
	return {$: 2, a: a};
};
var $author$project$Machine$Open = {$: 1};
var $author$project$Api$Pick = function (a) {
	return {$: 0, a: a};
};
var $author$project$Api$Picks = function (a) {
	return {$: 1, a: a};
};
var $author$project$Machine$Playing = function (a) {
	return {$: 1, a: a};
};
var $author$project$Machine$Posting = {$: 1};
var $author$project$Machine$PressDown = {$: 9};
var $author$project$Machine$PressUp = {$: 10};
var $author$project$Protocol$Probe = F2(
	function (a, b) {
		return {$: 14, a: a, b: b};
	});
var $author$project$Machine$Reading = function (a) {
	return {$: 1, a: a};
};
var $author$project$Protocol$Scan = {$: 20};
var $author$project$Machine$ScrollSlides = function (a) {
	return {$: 9, a: a};
};
var $author$project$Protocol$SendClose = function (a) {
	return {$: 13, a: a};
};
var $author$project$Protocol$SpeechAbort = {$: 2};
var $author$project$Protocol$SpeechStart = {$: 0};
var $author$project$Protocol$SpeechStop = {$: 1};
var $author$project$Protocol$TailscaleOpen = {$: 23};
var $author$project$Protocol$Tap = 0;
var $author$project$Machine$Tapped = {$: 2};
var $author$project$Machine$TellPicked = function (a) {
	return {$: 6, a: a};
};
var $author$project$Machine$TellVoice = function (a) {
	return {$: 7, a: a};
};
var $author$project$Machine$TryAgain = {$: 35};
var $author$project$Protocol$UploadStart = function (a) {
	return {$: 24, a: a};
};
var $author$project$Protocol$UploadStop = function (a) {
	return {$: 25, a: a};
};
var $author$project$Machine$Uploaded = function (a) {
	return {$: 1, a: a};
};
var $author$project$Machine$Uploading = function (a) {
	return {$: 0, a: a};
};
var $author$project$Machine$Viewing = function (a) {
	return {$: 1, a: a};
};
var $author$project$Machine$VoiceSheet = function (a) {
	return {$: 3, a: a};
};
var $author$project$Protocol$Warn = 4;
var $author$project$Machine$Watching = function (a) {
	return {$: 1, a: a};
};
var $author$project$Api$Words = function (a) {
	return {$: 2, a: a};
};
var $author$project$Protocol$SendTick = 1;
var $author$project$Machine$TellAnswer = F2(
	function (a, b) {
		return {$: 11, a: a, b: b};
	});
var $author$project$Machine$advance = F5(
	function (part, label, a, p, model) {
		var labels = _Utils_ap(
			a.ak,
			_List_fromArray(
				[label]));
		var answers = _Utils_ap(
			a.dk,
			_List_fromArray(
				[part]));
		return (_Utils_cmp(
			a.dn + 1,
			$elm$core$List$length(p.cK)) < 0) ? _Utils_Tuple2(
			_Utils_update(
				model,
				{
					g: $author$project$Machine$AnswerSheet(
						_Utils_update(
							a,
							{dk: answers, dn: a.dn + 1, ak: labels, U: $elm$core$Maybe$Nothing, G: $author$project$Machine$Choosing, N: _List_Nil, l: ''}))
				}),
			_List_fromArray(
				[
					$author$project$Machine$Host(
					$author$project$Protocol$Haptic(0))
				])) : _Utils_Tuple2(
			_Utils_update(
				model,
				{
					g: $author$project$Machine$AnswerSheet(
						_Utils_update(
							a,
							{dk: answers, ak: labels, U: $elm$core$Maybe$Nothing, G: $author$project$Machine$Posting, N: _List_Nil, l: ''}))
				}),
			_List_fromArray(
				[
					A2(
					$author$project$Machine$TellAnswer,
					a.cc,
					{dk: answers, aU: p.aU}),
					$author$project$Machine$Host(
					$author$project$Protocol$Haptic(1))
				]));
	});
var $author$project$Machine$andAlso = F2(
	function (more, _v0) {
		var m = _v0.a;
		var fx = _v0.b;
		return _Utils_Tuple2(
			m,
			_Utils_ap(more, fx));
	});
var $author$project$Machine$andThenStep = F2(
	function (f, _v0) {
		var m = _v0.a;
		var fx = _v0.b;
		var _v1 = f(m);
		var m2 = _v1.a;
		var fx2 = _v1.b;
		return _Utils_Tuple2(
			m2,
			_Utils_ap(fx, fx2));
	});
var $elm$core$List$drop = F2(
	function (n, list) {
		drop:
		while (true) {
			if (n <= 0) {
				return list;
			} else {
				if (!list.b) {
					return list;
				} else {
					var x = list.a;
					var xs = list.b;
					var $temp$n = n - 1,
						$temp$list = xs;
					n = $temp$n;
					list = $temp$list;
					continue drop;
				}
			}
		}
	});
var $author$project$Machine$currentQuestion = F2(
	function (a, p) {
		return $elm$core$List$head(
			A2($elm$core$List$drop, a.dn, p.cK));
	});
var $author$project$Machine$answerPick = F4(
	function (n, a, p, model) {
		var _v0 = _Utils_Tuple2(
			a.G,
			A2($author$project$Machine$currentQuestion, a, p));
		if (_v0.a.$ === 1) {
			var _v1 = _v0.a;
			return _Utils_Tuple2(model, _List_Nil);
		} else {
			if (!_v0.b.$) {
				var q = _v0.b.a;
				var _v2 = $elm$core$List$head(
					A2($elm$core$List$drop, n - 1, q.cA));
				if (!_v2.$) {
					var o = _v2.a;
					return o.eh ? _Utils_Tuple2(model, _List_Nil) : (q.d0 ? _Utils_Tuple2(
						_Utils_update(
							model,
							{
								g: $author$project$Machine$AnswerSheet(
									_Utils_update(
										a,
										{
											N: A2($elm$core$List$member, n, a.N) ? A2(
												$elm$core$List$filter,
												$elm$core$Basics$neq(n),
												a.N) : _Utils_ap(
												a.N,
												_List_fromArray(
													[n]))
										}))
							}),
						_List_fromArray(
							[
								$author$project$Machine$Host(
								$author$project$Protocol$Haptic(5))
							])) : A5(
						$author$project$Machine$advance,
						$author$project$Api$Pick(n),
						o.dW,
						a,
						p,
						model));
				} else {
					return _Utils_Tuple2(model, _List_Nil);
				}
			} else {
				return _Utils_Tuple2(model, _List_Nil);
			}
		}
	});
var $author$project$Machine$AskDoing = function (a) {
	return {$: 12, a: a};
};
var $author$project$Machine$AskWorkScreen = function (a) {
	return {$: 13, a: a};
};
var $author$project$Machine$askDoing = F2(
	function (model, d) {
		return model.aP ? $author$project$Machine$AskWorkScreen(d) : $author$project$Machine$AskDoing(d);
	});
var $author$project$Machine$Loaded = function (a) {
	return {$: 1, a: a};
};
var $author$project$Machine$forgetCursor = function (current) {
	if (current.$ === 1) {
		var d = current.a;
		var c = current.b;
		var _v1 = c.x;
		if (_v1.$ === 1) {
			var l = _v1.a;
			return A2(
				$author$project$Machine$With,
				d,
				_Utils_update(
					c,
					{
						x: $author$project$Machine$Loaded(
							_Utils_update(
								l,
								{dx: $elm$core$Maybe$Nothing}))
					}));
		} else {
			return current;
		}
	} else {
		return current;
	}
};
var $author$project$Machine$setTalk = F2(
	function (on, a) {
		return _Utils_update(
			a,
			{a_: on});
	});
var $author$project$Machine$connected = function (model) {
	var _v0 = model.w;
	if (_v0.$ === 2) {
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					d: A2($author$project$Machine$setTalk, true, model.d),
					w: $author$project$Machine$Online,
					e: $author$project$Machine$forgetCursor(model.e)
				}),
			A2(
				$elm$core$Maybe$withDefault,
				_List_Nil,
				A2(
					$elm$core$Maybe$map,
					function (d) {
						return _List_fromArray(
							[
								A2($author$project$Machine$AskTalk, d, $elm$core$Maybe$Nothing)
							]);
					},
					$author$project$Machine$destOf(model))));
	} else {
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{w: $author$project$Machine$Online}),
			_List_Nil);
	}
};
var $author$project$Machine$cursorOf = function (current) {
	if (current.$ === 1) {
		var log = current.b.x;
		if (log.$ === 1) {
			var l = log.a;
			return l.dx;
		} else {
			return $elm$core$Maybe$Nothing;
		}
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Machine$streamOf = function (exchange) {
	switch (exchange.$) {
		case 1:
			var f = exchange.a;
			return $elm$core$Maybe$Just(f.B);
		case 2:
			var t = exchange.a;
			return $elm$core$Maybe$Just(t.B);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Machine$endFollowingIf = F2(
	function (stream, model) {
		return _Utils_eq(
			$author$project$Machine$streamOf(model.h),
			$elm$core$Maybe$Just(stream)) ? _Utils_Tuple2(
			_Utils_update(
				model,
				{
					d: A2($author$project$Machine$setTalk, true, model.d),
					h: $author$project$Machine$Quiet
				}),
			A2(
				$elm$core$Maybe$withDefault,
				_List_Nil,
				A2(
					$elm$core$Maybe$map,
					function (d) {
						return _List_fromArray(
							[
								A2(
								$author$project$Machine$AskTalk,
								d,
								$author$project$Machine$cursorOf(model.e))
							]);
					},
					$author$project$Machine$destOf(model)))) : _Utils_Tuple2(model, _List_Nil);
	});
var $author$project$Machine$troubleOf = function (e) {
	switch (e.$) {
		case 3:
			var code = e.a;
			return ((code === 401) || (code === 403)) ? $elm$core$Maybe$Just(1) : (A2(
				$elm$core$List$member,
				code,
				_List_fromArray(
					[502, 503, 504])) ? $elm$core$Maybe$Just(0) : $elm$core$Maybe$Nothing);
		case 1:
			return $elm$core$Maybe$Just(0);
		case 2:
			return $elm$core$Maybe$Just(0);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Machine$failedToReach = F2(
	function (e, model) {
		var _v0 = $author$project$Machine$troubleOf(e);
		if (!_v0.$) {
			var trouble = _v0.a;
			return _Utils_update(
				model,
				{
					w: $author$project$Machine$Offline(trouble)
				});
		} else {
			return model;
		}
	});
var $author$project$Api$fileUrl = F3(
	function (server, _v0, id) {
		var thumb = _v0.eA;
		return A3(
			$author$project$Api$url,
			server,
			'file',
			A2(
				$elm$core$List$cons,
				A2($elm$url$Url$Builder$string, 'id', id),
				thumb ? _List_fromArray(
					[
						A2($elm$url$Url$Builder$int, 'thumb', 1)
					]) : _List_Nil));
	});
var $author$project$Machine$firstOf = function (names) {
	return A2(
		$elm$core$Maybe$withDefault,
		'',
		$elm$core$List$head(
			A2(
				$elm$core$List$filter,
				$elm$core$Basics$neq(''),
				names)));
};
var $author$project$Machine$Following = function (a) {
	return {$: 1, a: a};
};
var $author$project$Machine$Note = function (a) {
	return {$: 2, a: a};
};
var $author$project$Protocol$Reply = 3;
var $author$project$Machine$Trailing = function (a) {
	return {$: 2, a: a};
};
var $author$project$Machine$addMine = F3(
	function (to, mine, current) {
		if (current.$ === 1) {
			var d = current.a;
			var c = current.b;
			return _Utils_eq(d.a$, to.a$) ? A2(
				$author$project$Machine$With,
				d,
				_Utils_update(
					c,
					{
						u: _Utils_ap(
							c.u,
							_List_fromArray(
								[mine]))
					})) : current;
		} else {
			return current;
		}
	});
var $author$project$Machine$MyAnswer = function (a) {
	return {$: 1, a: a};
};
var $elm$core$Tuple$pair = F2(
	function (a, b) {
		return _Utils_Tuple2(a, b);
	});
var $author$project$Machine$settleMine = F2(
	function (items, mine) {
		var indexed = A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, items);
		var wordsAt = F3(
			function (said, count, before) {
				return A2(
					$elm$core$Maybe$map,
					$elm$core$Tuple$first,
					$elm$core$List$head(
						A2(
							$elm$core$List$drop,
							before,
							A2(
								$elm$core$List$filter,
								function (_v3) {
									var i = _v3.b;
									return A3($author$project$Machine$isYours, said, count, i);
								},
								indexed))));
			});
		var answeredAfter = function (at) {
			return A2(
				$elm$core$List$any,
				function (_v2) {
					var n = _v2.a;
					var i = _v2.b;
					return (_Utils_cmp(n, at) > 0) && (i.ev === 1);
				},
				indexed);
		};
		return A2(
			$elm$core$List$filter,
			function (m) {
				switch (m.$) {
					case 0:
						var w = m.a;
						return _Utils_cmp(
							A3(
								$author$project$Machine$countYou,
								w.c2,
								$elm$core$List$length(w.bK),
								items),
							w.Q) < 1;
					case 1:
						var a = m.a;
						var _v1 = A3(wordsAt, a.er, a.bi, a.Q);
						if (!_v1.$) {
							var at = _v1.a;
							return !answeredAfter(at);
						} else {
							return true;
						}
					default:
						return true;
				}
			},
			mine);
	});
var $author$project$Machine$answer = F3(
	function (f, text, current) {
		if (current.$ === 1) {
			var d = current.a;
			var c = current.b;
			return _Utils_eq(d.a$, f.ai.a$) ? A2(
				$author$project$Machine$With,
				d,
				_Utils_update(
					c,
					{
						u: A2(
							$author$project$Machine$settleMine,
							function () {
								var _v1 = c.x;
								if (_v1.$ === 1) {
									var l = _v1.a;
									return l.dV;
								} else {
									return _List_Nil;
								}
							}(),
							_Utils_ap(
								A2(
									$elm$core$List$filter,
									function (m) {
										if (m.$ === 1) {
											var a = m.a;
											return !_Utils_eq(a.bL, f.eI);
										} else {
											return true;
										}
									},
									c.u),
								_List_fromArray(
									[
										$author$project$Machine$MyAnswer(
										{Q: f.Q, bi: f.bi, bL: f.eI, er: f.er, c2: text})
									])))
					})) : current;
		} else {
			return current;
		}
	});
var $author$project$Machine$greetWith = F2(
	function (hello, _v0) {
		var model = _v0.a;
		var fx = _v0.b;
		var _v1 = model.e;
		if (_v1.$ === 1) {
			var d = _v1.a;
			var c = _v1.b;
			var _v2 = c.x;
			if (!_v2.$) {
				var greet = _v2.a.R;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							e: A2(
								$author$project$Machine$With,
								d,
								_Utils_update(
									c,
									{
										x: $author$project$Machine$NotLoaded(
											{
												R: A2(
													$elm$core$Maybe$map,
													function (_v3) {
														return hello;
													},
													greet)
											})
									}))
						}),
					fx);
			} else {
				return _Utils_Tuple2(model, fx);
			}
		} else {
			return _Utils_Tuple2(model, fx);
		}
	});
var $author$project$Protocol$AudioLoad = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $author$project$Protocol$AudioPlay = function (a) {
	return {$: 5, a: a};
};
var $author$project$Machine$Loading = function (a) {
	return {$: 0, a: a};
};
var $author$project$Machine$read = F3(
	function (voice, text, model) {
		var terminal = A2(
			$elm$core$Maybe$withDefault,
			'',
			A2(
				$elm$core$Maybe$map,
				A2(
					$elm$core$Basics$composeR,
					function ($) {
						return $.a$;
					},
					$author$project$Api$terminalToString),
				$author$project$Machine$destOf(model)));
		var url = A3(
			$author$project$Api$url,
			model.ag,
			'tts',
			_Utils_ap(
				_List_fromArray(
					[
						A2($elm$url$Url$Builder$string, 't', terminal),
						A2($elm$url$Url$Builder$string, 'text', text)
					]),
				A2(
					$elm$core$Maybe$withDefault,
					_List_Nil,
					A2(
						$elm$core$Maybe$map,
						function (v) {
							return _List_fromArray(
								[
									A2($elm$url$Url$Builder$string, 'v', v)
								]);
						},
						voice))));
		var _v0 = $author$project$Machine$fresh(model);
		var id = _v0.a;
		var m1 = _v0.b;
		var clip = {aU: id, c2: text};
		var _v1 = m1.c5;
		if (!_v1.$) {
			var _v2 = $author$project$Machine$fresh(m1);
			var timer = _v2.a;
			var m2 = _v2.b;
			return _Utils_Tuple2(
				_Utils_update(
					m2,
					{
						c5: $author$project$Machine$Reading(
							{
								ab: _List_Nil,
								aI: clip,
								by: $author$project$Machine$Loading(timer)
							})
					}),
				_List_fromArray(
					[
						$author$project$Machine$Host(
						A2($author$project$Protocol$AudioLoad, id, url)),
						$author$project$Machine$Host(
						$author$project$Protocol$AudioPlay(id)),
						A2($author$project$Machine$Timer, timer, $author$project$Machine$limits.bH)
					]));
		} else {
			var r = _v1.a;
			return _Utils_Tuple2(
				_Utils_update(
					m1,
					{
						c5: $author$project$Machine$Reading(
							_Utils_update(
								r,
								{
									ab: _Utils_ap(
										r.ab,
										_List_fromArray(
											[clip]))
								}))
					}),
				_List_fromArray(
					[
						$author$project$Machine$Host(
						A2($author$project$Protocol$AudioLoad, id, url))
					]));
		}
	});
var $author$project$Machine$say = F3(
	function (text, ms, model) {
		var _v0 = $author$project$Machine$fresh(model);
		var id = _v0.a;
		var m = _v0.b;
		return _Utils_Tuple2(
			_Utils_update(
				m,
				{
					n: $elm$core$Maybe$Just(
						{c2: text, p: id})
				}),
			_List_fromArray(
				[
					A2($author$project$Machine$Timer, id, ms)
				]));
	});
var $author$project$Machine$helloOf = F2(
	function (d, model) {
		return A2(
			$elm$core$Maybe$withDefault,
			'',
			A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.dO;
				},
				A2(
					$elm$core$Maybe$andThen,
					function (h) {
						return $elm$core$List$head(
							A2(
								$elm$core$List$filter,
								function (a) {
									return _Utils_eq(a.cc.a$, d.a$);
								},
								h.di));
					},
					model.r)));
	});
var $author$project$Machine$hush = function (model) {
	var _v0 = model.c5;
	if (!_v0.$) {
		return _Utils_Tuple2(model, _List_Nil);
	} else {
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{c5: $author$project$Machine$Silent}),
			_List_fromArray(
				[
					$author$project$Machine$Host($author$project$Protocol$AudioStop)
				]));
	}
};
var $author$project$Machine$stopFollowing = function (model) {
	var _v0 = $author$project$Machine$streamOf(model.h);
	if (!_v0.$) {
		var stream = _v0.a;
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{h: $author$project$Machine$Quiet}),
			_List_fromArray(
				[
					$author$project$Machine$Host(
					$author$project$Protocol$SendClose(stream))
				]));
	} else {
		return _Utils_Tuple2(model, _List_Nil);
	}
};
var $author$project$Machine$switchTo = F3(
	function (how, d, model) {
		var hello = how.R ? $elm$core$Maybe$Just(
			A2($author$project$Machine$helloOf, d, model)) : $elm$core$Maybe$Nothing;
		var _v0 = how.aV ? $author$project$Machine$stopFollowing(model) : _Utils_Tuple2(model, _List_Nil);
		var left = _v0.a;
		var leaveFx = _v0.b;
		var _v1 = $author$project$Machine$hush(left);
		var hushed = _v1.a;
		var hushFx = _v1.b;
		return _Utils_Tuple2(
			_Utils_update(
				hushed,
				{
					d: A2($author$project$Machine$setTalk, true, hushed.d),
					e: A2(
						$author$project$Machine$With,
						d,
						{
							x: $author$project$Machine$NotLoaded(
								{R: hello}),
							u: _List_Nil
						})
				}),
			A2(
				$elm$core$List$cons,
				A2($author$project$Machine$AskTalk, d, $elm$core$Maybe$Nothing),
				_Utils_ap(leaveFx, hushFx)));
	});
var $author$project$Machine$followingEventIf = F3(
	function (stream, event, model) {
		if (!_Utils_eq(
			$author$project$Machine$streamOf(model.h),
			$elm$core$Maybe$Just(stream))) {
			return _Utils_Tuple2(model, _List_Nil);
		} else {
			var setTalkBack = F2(
				function (on, x) {
					return _Utils_update(
						x,
						{
							z: on ? 0 : 1
						});
				});
			var _v0 = $author$project$Machine$fresh(model);
			var timer = _v0.a;
			var m = _v0.b;
			var again = _List_fromArray(
				[
					A2($author$project$Machine$Timer, timer, $author$project$Machine$limits.bG)
				]);
			var _v1 = _Utils_Tuple2(model.h, event);
			_v1$0:
			while (true) {
				_v1$2:
				while (true) {
					switch (_v1.a.$) {
						case 2:
							switch (_v1.b.$) {
								case 10:
									break _v1$0;
								case 7:
									if (!_v1.b.a.$) {
										var t = _v1.a.a;
										var on = _v1.b.a.a;
										return _Utils_Tuple2(
											A2(
												setTalkBack,
												on,
												_Utils_update(
													m,
													{
														h: $author$project$Machine$Trailing(
															_Utils_update(
																t,
																{p: timer}))
													})),
											again);
									} else {
										break _v1$2;
									}
								default:
									break _v1$2;
							}
						case 1:
							if (_v1.b.$ === 10) {
								break _v1$0;
							} else {
								var f = _v1.a.a;
								var alive = _Utils_update(
									m,
									{
										h: $author$project$Machine$Following(
											_Utils_update(
												f,
												{p: timer}))
									});
								_v3$6:
								while (true) {
									switch (event.$) {
										case 1:
											return _Utils_Tuple2(
												_Utils_update(
													m,
													{
														h: $author$project$Machine$Following(
															_Utils_update(
																f,
																{bk: true, p: timer}))
													}),
												again);
										case 2:
											return A2(
												$author$project$Machine$andAlso,
												again,
												A3($author$project$Machine$say, 'Up next, after what it\'s doing now', 5000, alive));
										case 5:
											var text = event.a;
											var shownAnswer = _Utils_update(
												alive,
												{
													e: A3($author$project$Machine$answer, f, text, alive.e)
												});
											return ((!alive.z) && ((!f.bk) && ((!$author$project$Machine$talking(alive.a)) && _Utils_eq(
												A2(
													$elm$core$Maybe$map,
													function ($) {
														return $.a$;
													},
													$author$project$Machine$destOf(alive)),
												$elm$core$Maybe$Just(f.ai.a$))))) ? A2(
												$author$project$Machine$andAlso,
												A2(
													$elm$core$List$cons,
													$author$project$Machine$Host(
														$author$project$Protocol$Haptic(3)),
													again),
												A3($author$project$Machine$read, $elm$core$Maybe$Nothing, text, shownAnswer)) : _Utils_Tuple2(
												shownAnswer,
												A2(
													$elm$core$List$cons,
													$author$project$Machine$Host(
														$author$project$Protocol$Haptic(3)),
													again));
										case 6:
											var d = event.a;
											var hello = event.b;
											return A2(
												$author$project$Machine$andAlso,
												again,
												A2(
													$author$project$Machine$greetWith,
													hello,
													A3(
														$author$project$Machine$switchTo,
														{
															R: (!alive.z) && ((!f.bk) && (!$author$project$Machine$talking(alive.a))),
															aV: false
														},
														d,
														_Utils_update(
															alive,
															{
																h: $author$project$Machine$Trailing(
																	{B: f.B, p: timer})
															}))));
										case 7:
											if (!event.a.$) {
												var on = event.a.a;
												return _Utils_Tuple2(
													A2(setTalkBack, on, alive),
													again);
											} else {
												break _v3$6;
											}
										case 8:
											var text = event.a;
											return _Utils_Tuple2(
												_Utils_update(
													alive,
													{
														e: A3(
															$author$project$Machine$addMine,
															f.ai,
															$author$project$Machine$Note(text),
															alive.e)
													}),
												again);
										default:
											break _v3$6;
									}
								}
								return _Utils_Tuple2(alive, again);
							}
						default:
							if (_v1.b.$ === 10) {
								break _v1$0;
							} else {
								var _v4 = _v1.a;
								return _Utils_Tuple2(model, _List_Nil);
							}
					}
				}
				var t = _v1.a.a;
				return _Utils_Tuple2(
					_Utils_update(
						m,
						{
							h: $author$project$Machine$Trailing(
								_Utils_update(
									t,
									{p: timer}))
						}),
					again);
			}
			var _v2 = _v1.b;
			return A2($author$project$Machine$endFollowingIf, stream, model);
		}
	});
var $author$project$Machine$AnswerFailed = function (a) {
	return {$: 2, a: a};
};
var $elm$core$String$trimRight = _String_trimRight;
var $author$project$Machine$aboutOf = function (p) {
	var _short = F2(
		function (n, s) {
			return (_Utils_cmp(
				$elm$core$String$length(s),
				n) > 0) ? ($elm$core$String$trimRight(
				A2($elm$core$String$left, n - 1, s)) + '…') : s;
		});
	if (p.b8 !== '') {
		return A2(
			_short,
			28,
			A2(
				$elm$core$String$join,
				' ',
				A2(
					$elm$core$List$take,
					2,
					$elm$core$String$words(p.b8))));
	} else {
		var _v0 = p.cK;
		if (_v0.b) {
			if (!_v0.b.b) {
				var q = _v0.a;
				return A2(
					_short,
					32,
					$author$project$Machine$firstOf(
						_List_fromArray(
							[q.dN, q.ek])));
			} else {
				var qs = _v0;
				return $elm$core$String$fromInt(
					$elm$core$List$length(qs)) + ' questions';
			}
		} else {
			return A2(_short, 32, p.c0);
		}
	}
};
var $author$project$Machine$computerName = function (model) {
	return $author$project$Machine$firstOf(
		_List_fromArray(
			[model.dP, 'your computer']));
};
var $author$project$Machine$setHerd = F2(
	function (on, a) {
		return _Utils_update(
			a,
			{r: on});
	});
var $author$project$Machine$gotAnswer = F3(
	function (t, result, model) {
		var sheetFor = function () {
			var _v3 = model.g;
			if (_v3.$ === 4) {
				var a = _v3.a;
				return _Utils_eq(a.cc.a$, t) ? $elm$core$Maybe$Just(a) : $elm$core$Maybe$Nothing;
			} else {
				return $elm$core$Maybe$Nothing;
			}
		}();
		var key = $author$project$Api$terminalToString(t);
		var withPrompt = F2(
			function (p, m) {
				var _v2 = _Utils_Tuple2(
					p,
					A2($elm$core$Dict$get, key, m.o));
				if ((!_v2.a.$) && (!_v2.b.$)) {
					var _new = _v2.a.a;
					var seen = _v2.b.a;
					return _Utils_update(
						m,
						{
							o: A3(
								$elm$core$Dict$insert,
								key,
								_Utils_update(
									seen,
									{
										ej: $elm$core$Maybe$Just(_new)
									}),
								m.o)
						});
				} else {
					return m;
				}
			});
		var failed = F2(
			function (why, m) {
				if (!sheetFor.$) {
					var a = sheetFor.a;
					return _Utils_Tuple2(
						_Utils_update(
							m,
							{
								g: $author$project$Machine$AnswerSheet(
									_Utils_update(
										a,
										{
											dk: _List_Nil,
											dn: 0,
											ak: _List_Nil,
											U: $elm$core$Maybe$Nothing,
											G: $author$project$Machine$AnswerFailed(why),
											N: _List_Nil
										}))
							}),
						_List_fromArray(
							[
								$author$project$Machine$Host(
								$author$project$Protocol$Haptic(4))
							]));
				} else {
					return _Utils_Tuple2(m, _List_Nil);
				}
			});
		if (!result.$) {
			var r = result.a;
			if (r.ed) {
				var label = A2(
					$elm$core$Maybe$withDefault,
					'',
					A2(
						$elm$core$Maybe$map,
						A2(
							$elm$core$Basics$composeR,
							function ($) {
								return $.ak;
							},
							$elm$core$String$join(', ')),
						sheetFor));
				var asked = A2(
					$elm$core$Maybe$andThen,
					function ($) {
						return $.ej;
					},
					A2($elm$core$Dict$get, key, model.o));
				return _Utils_Tuple2(
					function (m) {
						return _Utils_update(
							m,
							{
								o: A3(
									$elm$core$Dict$update,
									key,
									$elm$core$Maybe$map(
										function (seen) {
											return _Utils_update(
												seen,
												{ej: r.ej});
										}),
									m.o)
							});
					}(
						_Utils_update(
							model,
							{
								W: A3(
									$elm$core$Dict$insert,
									key,
									{
										df: A2(
											$elm$core$Maybe$withDefault,
											'',
											A2($elm$core$Maybe$map, $author$project$Machine$aboutOf, asked)),
										dW: label
									},
									model.W),
								d: A2($author$project$Machine$setHerd, true, model.d),
								g: (!_Utils_eq(sheetFor, $elm$core$Maybe$Nothing)) ? $author$project$Machine$Closed : model.g
							})),
					A2(
						$author$project$Machine$when,
						!model.d.r,
						_List_fromArray(
							[$author$project$Machine$AskHerd])));
			} else {
				return A2(
					failed,
					$author$project$Machine$firstOf(
						_List_fromArray(
							[r.eG, 'It didn\'t take. Look at its terminal.'])),
					A2(withPrompt, r.ej, model));
			}
		} else {
			return A2(
				failed,
				'Couldn\'t reach ' + ($author$project$Machine$computerName(model) + '. Look at its terminal, or try again.'),
				model);
		}
	});
var $author$project$Machine$heardLive = F5(
	function (viaDoing, t, isWorking, line, model) {
		if ((!_Utils_eq(
			A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.a$;
				},
				$author$project$Machine$destOf(model)),
			$elm$core$Maybe$Just(t))) || (!_Utils_eq(model.am, $elm$core$Maybe$Nothing))) {
			return model;
		} else {
			var had = A2(
				$elm$core$Maybe$withDefault,
				'',
				A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.d_;
					},
					A2(
						$elm$core$Maybe$andThen,
						function (l) {
							return _Utils_eq(l.a$, t) ? $elm$core$Maybe$Just(l) : $elm$core$Maybe$Nothing;
						},
						model.T)));
			return _Utils_update(
				model,
				{
					T: $elm$core$Maybe$Just(
						{
							bn: viaDoing,
							d_: ((line === '') && isWorking) ? had : line,
							a$: t,
							eJ: isWorking
						})
				});
		}
	});
var $author$project$Machine$gotDoing = F3(
	function (t, result, model) {
		if (!result.$) {
			if (!result.a.$) {
				var x = result.a.a;
				return _Utils_Tuple2(
					A5($author$project$Machine$heardLive, true, t, x.eJ, x.d_, model),
					_List_Nil);
			} else {
				var _v1 = result.a;
				var _v2 = $author$project$Machine$destOf(model);
				if (!_v2.$) {
					var d = _v2.a;
					return _Utils_eq(d.a$, t) ? _Utils_Tuple2(
						_Utils_update(
							model,
							{X: true, aP: true}),
						_List_fromArray(
							[
								$author$project$Machine$AskWorkScreen(d)
							])) : _Utils_Tuple2(
						_Utils_update(
							model,
							{aP: true}),
						_List_Nil);
				} else {
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{aP: true}),
						_List_Nil);
				}
			}
		} else {
			return _Utils_Tuple2(model, _List_Nil);
		}
	});
var $author$project$Machine$gotHerd = F2(
	function (result, model) {
		if (result.$ === 1) {
			var e = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						w: $author$project$Machine$Offline(
							A2(
								$elm$core$Maybe$withDefault,
								0,
								$author$project$Machine$troubleOf(e)))
					}),
				_List_Nil);
		} else {
			var h = result.a;
			var found = function (d) {
				return $elm$core$List$head(
					A2(
						$elm$core$List$filter,
						function (a) {
							return _Utils_eq(a.a$, d.a$);
						},
						A2(
							$elm$core$List$map,
							function ($) {
								return $.cc;
							},
							h.di)));
			};
			var firstChoice = function () {
				var _v6 = A2($elm$core$Maybe$andThen, found, h.cC);
				if (!_v6.$) {
					var p = _v6.a;
					return $elm$core$Maybe$Just(p);
				} else {
					return $elm$core$List$head(
						A2(
							$elm$core$List$map,
							function ($) {
								return $.cc;
							},
							h.di));
				}
			}();
			var asleep = function (d) {
				return (!_Utils_eq(model.r, $elm$core$Maybe$Nothing)) && ((d.bP !== '') && (!A2(
					$elm$core$List$any,
					function (a) {
						return _Utils_eq(a.cc.bP, d.bP);
					},
					h.di)));
			};
			var _v1 = $author$project$Machine$connected(
				_Utils_update(
					model,
					{
						r: $elm$core$Maybe$Just(h),
						dP: $author$project$Machine$firstOf(
							_List_fromArray(
								[h.bP, model.dP]))
					}));
			var m = _v1.a;
			var fx = _v1.b;
			var _v2 = m.e;
			if (!_v2.$) {
				if (!firstChoice.$) {
					var d = firstChoice.a;
					return A2(
						$author$project$Machine$andAlso,
						fx,
						A3(
							$author$project$Machine$switchTo,
							{R: false, aV: false},
							d,
							m));
				} else {
					return _Utils_Tuple2(m, fx);
				}
			} else {
				var d = _v2.a;
				var conv = _v2.b;
				if (!_Utils_eq(
					found(d),
					$elm$core$Maybe$Nothing)) {
					return _Utils_Tuple2(
						_Utils_update(
							m,
							{
								e: A2(
									$author$project$Machine$With,
									A2(
										$elm$core$Maybe$withDefault,
										d,
										found(d)),
									conv)
							}),
						fx);
				} else {
					if (asleep(d)) {
						return _Utils_Tuple2(m, fx);
					} else {
						if (!firstChoice.$) {
							var other = firstChoice.a;
							return A2(
								$author$project$Machine$andAlso,
								fx,
								A3(
									$author$project$Machine$switchTo,
									{R: false, aV: true},
									other,
									m));
						} else {
							var _v5 = $author$project$Machine$stopFollowing(m);
							var left = _v5.a;
							var leaveFx = _v5.b;
							return _Utils_Tuple2(
								_Utils_update(
									left,
									{e: $author$project$Machine$NoAgent}),
								_Utils_ap(fx, leaveFx));
						}
					}
				}
			}
		}
	});
var $author$project$Machine$inHerd = F2(
	function (d, model) {
		return A2(
			$elm$core$Maybe$withDefault,
			false,
			A2(
				$elm$core$Maybe$map,
				A2(
					$elm$core$Basics$composeR,
					function ($) {
						return $.di;
					},
					$elm$core$List$any(
						function (a) {
							return _Utils_eq(a.cc.a$, d.a$);
						})),
				model.r));
	});
var $author$project$Machine$quiet = function (model) {
	return _Utils_eq(model.a, $author$project$Machine$Idle) && (!$author$project$Machine$answering(model.h));
};
var $author$project$Machine$gotPicked = F2(
	function (result, model) {
		if (result.$ === 1) {
			var e = result.a;
			return _Utils_Tuple2(
				A2($author$project$Machine$failedToReach, e, model),
				_List_Nil);
		} else {
			var p = result.a;
			var _v1 = $author$project$Machine$connected(model);
			var m = _v1.a;
			var fx = _v1.b;
			var _v2 = p.cC;
			if (!_v2.$) {
				var d = _v2.a;
				return ((!_Utils_eq(
					$elm$core$Maybe$Just(d.a$),
					A2(
						$elm$core$Maybe$map,
						function ($) {
							return $.a$;
						},
						$author$project$Machine$destOf(m)))) && ($author$project$Machine$quiet(m) && A2($author$project$Machine$inHerd, d, m))) ? A2(
					$author$project$Machine$andAlso,
					fx,
					A3(
						$author$project$Machine$switchTo,
						{R: false, aV: false},
						d,
						m)) : _Utils_Tuple2(m, fx);
			} else {
				return _Utils_Tuple2(m, fx);
			}
		}
	});
var $author$project$Machine$newAnswering = function (d) {
	return {dk: _List_Nil, dn: 0, cc: d, ak: _List_Nil, U: $elm$core$Maybe$Nothing, G: $author$project$Machine$Choosing, N: _List_Nil, l: ''};
};
var $author$project$Machine$gotPrompt = F3(
	function (t, result, model) {
		var key = $author$project$Api$terminalToString(t);
		var _v0 = A2($elm$core$Dict$get, key, model.o);
		if (_v0.$ === 1) {
			return _Utils_Tuple2(model, _List_Nil);
		} else {
			var seen = _v0.a;
			if (!result.$) {
				var p = result.a;
				var before = A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.aU;
					},
					seen.ej);
				var _new = (p.bq !== 5) && (!_Utils_eq(
					before,
					$elm$core$Maybe$Just(p.aU)));
				var sheet = function () {
					var _v2 = model.g;
					if (_v2.$ === 4) {
						var a = _v2.a;
						return (_Utils_eq(a.cc.a$, t) && ((!_Utils_eq(
							before,
							$elm$core$Maybe$Just(p.aU))) && (!_Utils_eq(a.G, $author$project$Machine$Posting)))) ? $author$project$Machine$AnswerSheet(
							$author$project$Machine$newAnswering(a.cc)) : model.g;
					} else {
						return model.g;
					}
				}();
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							W: _new ? A2($elm$core$Dict$remove, key, model.W) : model.W,
							o: A3(
								$elm$core$Dict$insert,
								key,
								_Utils_update(
									seen,
									{
										d: false,
										ej: $elm$core$Maybe$Just(p)
									}),
								model.o),
							g: sheet
						}),
					_List_Nil);
			} else {
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							o: A3(
								$elm$core$Dict$insert,
								key,
								_Utils_update(
									seen,
									{d: false}),
								model.o)
						}),
					_List_Nil);
			}
		}
	});
var $author$project$Machine$took = F4(
	function (log, d, conv, model) {
		var loaded = function (known) {
			return A2(
				$author$project$Machine$With,
				d,
				{
					x: $author$project$Machine$Loaded(
						{
							dx: $elm$core$Maybe$Just(log.dx),
							dV: log.dV,
							br: known,
							er: log.er
						}),
					u: A2($author$project$Machine$settleMine, log.dV, conv.u)
				});
		};
		var late = A2(
			$elm$core$List$map,
			function ($) {
				return $.aU;
			},
			A2(
				$elm$core$List$filter,
				function ($) {
					return $.dX;
				},
				log.dV));
		var _v0 = conv.x;
		if (!_v0.$) {
			var greet = _v0.a.R;
			var m = _Utils_update(
				model,
				{
					e: loaded(late)
				});
			if (!greet.$) {
				var hello = greet.a;
				var text = A2(
					$elm$core$String$join,
					' ',
					A2(
						$elm$core$List$filter,
						$elm$core$Basics$neq(''),
						_List_fromArray(
							[hello, log.er])));
				return ((text !== '') && ((!model.z) && $author$project$Machine$quiet(model))) ? A3($author$project$Machine$read, $elm$core$Maybe$Nothing, text, m) : _Utils_Tuple2(m, _List_Nil);
			} else {
				return _Utils_Tuple2(m, _List_Nil);
			}
		} else {
			var l = _v0.a;
			var news = A2(
				$elm$core$List$filter,
				function (i) {
					return i.dX && (!A2($elm$core$List$member, i.aU, l.br));
				},
				log.dV);
			var mineLast = _Utils_eq(log.cp, model.aW);
			return ((!_Utils_eq(news, _List_Nil)) && (mineLast && (!$author$project$Machine$quiet(model)))) ? _Utils_Tuple2(
				_Utils_update(
					model,
					{
						e: loaded(l.br)
					}),
				_List_Nil) : (((!_Utils_eq(news, _List_Nil)) && (mineLast && (!model.z))) ? A3(
				$elm$core$List$foldl,
				F2(
					function (i, acc) {
						return A2(
							$author$project$Machine$andThenStep,
							A2($author$project$Machine$read, $elm$core$Maybe$Nothing, i.c2),
							acc);
					}),
				_Utils_Tuple2(
					_Utils_update(
						model,
						{
							e: loaded(late)
						}),
					_List_Nil),
				news) : _Utils_Tuple2(
				_Utils_update(
					model,
					{
						e: loaded(late)
					}),
				_List_Nil));
		}
	});
var $author$project$Machine$withLog = F2(
	function (f, current) {
		if (current.$ === 1) {
			var d = current.a;
			var c = current.b;
			return A2(
				$author$project$Machine$With,
				d,
				_Utils_update(
					c,
					{
						x: f(c.x)
					}));
		} else {
			return current;
		}
	});
var $author$project$Machine$gotTalk = F3(
	function (t, result, model) {
		var forUs = _Utils_eq(
			A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.a$;
				},
				$author$project$Machine$destOf(model)),
			$elm$core$Maybe$Just(t));
		if (result.$ === 1) {
			if ((result.a.$ === 3) && (result.a.a === 404)) {
				var _v1 = _Utils_eq(model.r, $elm$core$Maybe$Nothing) ? _Utils_Tuple2(model, _List_Nil) : $author$project$Machine$connected(model);
				var m = _v1.a;
				var fx = _v1.b;
				return forUs ? _Utils_Tuple2(
					_Utils_update(
						m,
						{
							e: A2(
								$author$project$Machine$withLog,
								function (_v2) {
									return $author$project$Machine$Loaded(
										{dx: $elm$core$Maybe$Nothing, dV: _List_Nil, br: _List_Nil, er: ''});
								},
								m.e)
						}),
					fx) : _Utils_Tuple2(m, fx);
			} else {
				var e = result.a;
				return _Utils_Tuple2(
					A2($author$project$Machine$failedToReach, e, model),
					_List_Nil);
			}
		} else {
			var talk = result.a;
			var _v3 = $author$project$Machine$connected(model);
			var m = _v3.a;
			var fx = _v3.b;
			if (!forUs) {
				return _Utils_Tuple2(m, fx);
			} else {
				var _v4 = _Utils_Tuple2(talk, m.e);
				if (_v4.b.$ === 1) {
					if (_v4.a.$ === 1) {
						var c = _v4.a.a;
						var _v5 = _v4.b;
						var d = _v5.a;
						var conv = _v5.b;
						var _v6 = conv.x;
						if (_v6.$ === 1) {
							var l = _v6.a;
							return _Utils_Tuple2(
								_Utils_update(
									m,
									{
										e: A2(
											$author$project$Machine$With,
											d,
											_Utils_update(
												conv,
												{
													x: $author$project$Machine$Loaded(
														_Utils_update(
															l,
															{
																dx: $elm$core$Maybe$Just(c)
															}))
												}))
									}),
								fx);
						} else {
							return _Utils_Tuple2(
								_Utils_update(
									m,
									{
										d: A2($author$project$Machine$setTalk, true, m.d)
									}),
								A2(
									$elm$core$List$cons,
									A2($author$project$Machine$AskTalk, d, $elm$core$Maybe$Nothing),
									fx));
						}
					} else {
						var log = _v4.a.a;
						var _v7 = _v4.b;
						var d = _v7.a;
						var conv = _v7.b;
						return A2(
							$author$project$Machine$andAlso,
							fx,
							A4($author$project$Machine$took, log, d, conv, m));
					}
				} else {
					var _v8 = _v4.b;
					return _Utils_Tuple2(m, fx);
				}
			}
		}
	});
var $elm$core$String$replace = F3(
	function (before, after, string) {
		return A2(
			$elm$core$String$join,
			after,
			A2($elm$core$String$split, before, string));
	});
var $author$project$Machine$iconOf = function (computer) {
	var link = $author$project$Api$linkToString(computer.d$);
	return A3($elm$core$String$replace, '/?k=', '/icon.png?k=', link);
};
var $author$project$Machine$isAnswering = function (model) {
	var _v0 = model.g;
	if (_v0.$ === 4) {
		return true;
	} else {
		return false;
	}
};
var $author$project$Machine$isUploading = function (upload) {
	if (!upload.$) {
		return true;
	} else {
		return false;
	}
};
var $author$project$Machine$keepWords = F3(
	function (why, heard, model) {
		return ($author$project$Machine$wordsOf(heard) === '') ? A2(
			$author$project$Machine$andAlso,
			_List_fromArray(
				[
					$author$project$Machine$Host($author$project$Protocol$SpeechAbort)
				]),
			A3(
				$author$project$Machine$say,
				why,
				$author$project$Machine$limits.n,
				_Utils_update(
					model,
					{a: $author$project$Machine$Idle}))) : A2(
			$author$project$Machine$andAlso,
			_List_fromArray(
				[
					$author$project$Machine$Host($author$project$Protocol$SpeechAbort)
				]),
			A3(
				$author$project$Machine$say,
				$elm$core$String$trim(why + ' Your words are here.'),
				$author$project$Machine$limits.n,
				_Utils_update(
					model,
					{
						a: $author$project$Machine$fixing(
							$author$project$Machine$wordsOf(heard))
					})));
	});
var $author$project$Machine$leaveVoiceSheet = function (model) {
	var _v0 = model.g;
	if ((_v0.$ === 3) && (!_v0.a.$)) {
		return $author$project$Machine$hush(model);
	} else {
		return _Utils_Tuple2(model, _List_Nil);
	}
};
var $elm$core$String$lines = _String_lines;
var $author$project$Work$short = function (s) {
	return ($elm$core$String$length(s) > 90) ? ($elm$core$String$trimRight(
		A2($elm$core$String$left, 89, s)) + '…') : s;
};
var $author$project$Work$spinnerGlyphs = _List_fromArray(
	['·', '✢', '✳', '✶', '✻', '✽', '*', '✺', '✹', '✷', '✸']);
var $author$project$Work$spinner = function (l) {
	var _v0 = $elm$core$String$uncons(l);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var c = _v1.a;
		var rest = _v1.b;
		var words = $elm$core$String$trim(rest);
		var cut = function () {
			var _v2 = A2($elm$core$String$indexes, ' (', words);
			if (_v2.b) {
				var at = _v2.a;
				return A2($elm$core$String$left, at, words);
			} else {
				return words;
			}
		}();
		return (A2($elm$core$List$member, c, $author$project$Work$spinnerGlyphs) && (A2($elm$core$String$startsWith, ' ', rest) && ((A2($elm$core$String$contains, '…', words) || A2($elm$core$String$contains, 'esc to interrupt', words)) && ($elm$core$String$trim(cut) !== '')))) ? $elm$core$Maybe$Just(
			$author$project$Work$short(
				$elm$core$String$trim(cut))) : $elm$core$Maybe$Nothing;
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Work$tool = function (l) {
	if (A2($elm$core$String$startsWith, '⏺ ', l)) {
		var call = $elm$core$String$trim(
			A2($elm$core$String$dropLeft, 2, l));
		var name = A2(
			$elm$core$Maybe$withDefault,
			'',
			$elm$core$List$head(
				A2($elm$core$String$split, '(', call)));
		return (A2($elm$core$String$contains, '(', call) && ((name !== '') && (!A2($elm$core$String$contains, ' ', name)))) ? $elm$core$Maybe$Just(
			$author$project$Work$short(call)) : $elm$core$Maybe$Nothing;
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Work$lineFromScreen = function (screen) {
	var lines = $elm$core$List$reverse(
		A2(
			$elm$core$List$map,
			$elm$core$String$trim,
			$elm$core$String$lines(screen)));
	var firstJust = F2(
		function (f, list) {
			firstJust:
			while (true) {
				if (list.b) {
					var x = list.a;
					var rest = list.b;
					var _v1 = f(x);
					if (!_v1.$) {
						var y = _v1.a;
						return $elm$core$Maybe$Just(y);
					} else {
						var $temp$f = f,
							$temp$list = rest;
						f = $temp$f;
						list = $temp$list;
						continue firstJust;
					}
				} else {
					return $elm$core$Maybe$Nothing;
				}
			}
		});
	var _v2 = A2(firstJust, $author$project$Work$spinner, lines);
	if (!_v2.$) {
		var s = _v2.a;
		return s;
	} else {
		return A2(
			$elm$core$Maybe$withDefault,
			'',
			A2(firstJust, $author$project$Work$tool, lines));
	}
};
var $author$project$Machine$Opening = function (a) {
	return {$: 0, a: a};
};
var $author$project$Machine$Pressing = function (a) {
	return {$: 0, a: a};
};
var $author$project$Machine$listen = F2(
	function (heard, model) {
		var _v0 = $author$project$Machine$fresh(model);
		var hold = _v0.a;
		var m1 = _v0.b;
		var _v1 = $author$project$Machine$fresh(m1);
		var open = _v1.a;
		var m2 = _v1.b;
		var _v2 = $author$project$Machine$hush(
			_Utils_update(
				m2,
				{n: $elm$core$Maybe$Nothing}));
		var hushed = _v2.a;
		var fx = _v2.b;
		return _Utils_Tuple2(
			_Utils_update(
				hushed,
				{
					a: $author$project$Machine$Listening(
						{
							bj: false,
							c: heard,
							aX: $author$project$Machine$Opening(open),
							av: $author$project$Machine$Pressing(hold)
						})
				}),
			_Utils_ap(
				_List_fromArray(
					[
						$author$project$Machine$Host($author$project$Protocol$SpeechStart),
						A2($author$project$Machine$Timer, hold, $author$project$Machine$limits.bN),
						A2($author$project$Machine$Timer, open, $author$project$Machine$limits.cs),
						$author$project$Machine$Host(
						$author$project$Protocol$Haptic(0))
					]),
				_Utils_ap(
					A2(
						$author$project$Machine$when,
						!model.z,
						_List_fromArray(
							[
								$author$project$Machine$Host($author$project$Protocol$AudioUnlock)
							])),
					fx)));
	});
var $author$project$Machine$lostAnswer = F3(
	function (stream, trouble, model) {
		return _Utils_eq(
			$author$project$Machine$streamOf(model.h),
			$elm$core$Maybe$Just(stream)) ? _Utils_Tuple2(
			_Utils_update(
				model,
				{w: trouble, h: $author$project$Machine$Quiet}),
			_List_Nil) : _Utils_Tuple2(model, _List_Nil);
	});
var $author$project$Machine$micOff = function (turn) {
	switch (turn.$) {
		case 1:
			return _List_fromArray(
				[
					$author$project$Machine$Host($author$project$Protocol$SpeechAbort)
				]);
		case 2:
			return _List_fromArray(
				[
					$author$project$Machine$Host($author$project$Protocol$SpeechAbort)
				]);
		case 3:
			var f = turn.a;
			return A2(
				$author$project$Machine$when,
				f._,
				_List_fromArray(
					[
						$author$project$Machine$Host($author$project$Protocol$SpeechAbort)
					]));
		default:
			return _List_Nil;
	}
};
var $elm$core$Basics$min = F2(
	function (x, y) {
		return (_Utils_cmp(x, y) < 0) ? x : y;
	});
var $author$project$Machine$nextClipIf = F3(
	function (clip, why, model) {
		var _v0 = model.c5;
		if (_v0.$ === 1) {
			var r = _v0.a;
			if (!_Utils_eq(r.aI.aU, clip)) {
				return _Utils_Tuple2(model, _List_Nil);
			} else {
				var _v1 = function () {
					var _v2 = r.ab;
					if (_v2.b) {
						var first = _v2.a;
						var rest = _v2.b;
						var _v3 = $author$project$Machine$fresh(model);
						var timer = _v3.a;
						var m1 = _v3.b;
						return _Utils_Tuple2(
							_Utils_update(
								m1,
								{
									c5: $author$project$Machine$Reading(
										{
											ab: rest,
											aI: first,
											by: $author$project$Machine$Loading(timer)
										})
								}),
							_List_fromArray(
								[
									$author$project$Machine$Host(
									$author$project$Protocol$AudioPlay(first.aU)),
									A2($author$project$Machine$Timer, timer, $author$project$Machine$limits.bH)
								]));
					} else {
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{c5: $author$project$Machine$Silent}),
							_List_Nil);
					}
				}();
				var m = _v1.a;
				var fx = _v1.b;
				if (!why.$) {
					var text = why.a;
					return A2(
						$author$project$Machine$andAlso,
						fx,
						A3($author$project$Machine$say, text, $author$project$Machine$limits.n, m));
				} else {
					return _Utils_Tuple2(m, fx);
				}
			}
		} else {
			return _Utils_Tuple2(model, _List_Nil);
		}
	});
var $author$project$Machine$AskPrompt = function (a) {
	return {$: 10, a: a};
};
var $author$project$Machine$openAnswer = F2(
	function (d, model) {
		var key = $author$project$Api$terminalToString(d.a$);
		var seen = A2(
			$elm$core$Maybe$withDefault,
			{d: false, ej: $elm$core$Maybe$Nothing, eu: 0},
			A2($elm$core$Dict$get, key, model.o));
		var _v0 = $author$project$Machine$leaveVoiceSheet(model);
		var hushed = _v0.a;
		var fx = _v0.b;
		return _Utils_Tuple2(
			_Utils_update(
				hushed,
				{
					o: A3(
						$elm$core$Dict$insert,
						key,
						_Utils_update(
							seen,
							{d: true}),
						model.o),
					ae: $author$project$Machine$NotRemoving,
					g: $author$project$Machine$AnswerSheet(
						$author$project$Machine$newAnswering(d))
				}),
			_Utils_ap(
				fx,
				A2(
					$author$project$Machine$when,
					!seen.d,
					_List_fromArray(
						[
							$author$project$Machine$AskPrompt(d)
						]))));
	});
var $author$project$Protocol$EditPhrase = function (a) {
	return {$: 10, a: a};
};
var $author$project$Machine$phraseNow = F2(
	function (_final, f) {
		var now = $author$project$Machine$joinHeard(f.c.m);
		var text = A2(
			$elm$core$String$join,
			' ',
			A2(
				$elm$core$List$drop,
				$elm$core$List$length(
					A2(
						$elm$core$List$filter,
						$elm$core$Basics$neq(''),
						$elm$core$String$words(f.ay))),
				$elm$core$String$words(now)));
		return ($elm$core$String$trim(text) === '') ? _List_Nil : _List_fromArray(
			[
				$author$project$Machine$Host(
				$author$project$Protocol$EditPhrase(
					{
						dK: _final,
						aU: f.at,
						c2: $elm$core$String$trim(text)
					}))
			]);
	});
var $author$project$Machine$fileLimits = {b4: (100 * 1024) * 1024, cu: 10};
var $author$project$Api$uploadUrl = F2(
	function (server, f) {
		return A3(
			$author$project$Api$url,
			server,
			'upload',
			_List_fromArray(
				[
					A2($elm$url$Url$Builder$string, 'name', f.aH),
					A2($elm$url$Url$Builder$string, 'type', f.bS)
				]));
	});
var $author$project$Machine$pickFiles = F2(
	function (picked, model) {
		var room = $author$project$Machine$fileLimits.cu - $elm$core$List$length(model.i);
		var fits = A2(
			$elm$core$List$filter,
			function (p) {
				return _Utils_cmp(p.cW, $author$project$Machine$fileLimits.b4) < 1;
			},
			picked);
		var taking = A2($elm$core$List$take, room, fits);
		var why = (_Utils_cmp(
			$elm$core$List$length(fits),
			$elm$core$List$length(picked)) < 0) ? $elm$core$Maybe$Just('That file is over 100 MB.') : ((_Utils_cmp(
			$elm$core$List$length(taking),
			$elm$core$List$length(fits)) < 0) ? $elm$core$Maybe$Just('Up to 10 files go at a time.') : $elm$core$Maybe$Nothing);
		var add = F2(
			function (p, _v2) {
				var m = _v2.a;
				var fx = _v2.b;
				var _v1 = $author$project$Machine$fresh(m);
				var id = _v1.a;
				var next = _v1.b;
				return _Utils_Tuple2(
					_Utils_update(
						next,
						{
							i: _Utils_ap(
								next.i,
								_List_fromArray(
									[
										{
										K: p.K,
										aU: id,
										bq: A2($author$project$Api$kindOf, p.bS, p.aH),
										bS: p.bS,
										aH: p.aH,
										cW: p.cW,
										aM: $author$project$Machine$Uploading(0)
									}
									]))
						}),
					_Utils_ap(
						fx,
						_List_fromArray(
							[
								$author$project$Machine$Host(
								$author$project$Protocol$UploadStart(
									{
										K: p.K,
										aU: id,
										a0: A2(
											$author$project$Api$uploadUrl,
											model.ag,
											{bS: p.bS, aH: p.aH})
									}))
							])));
			});
		var added = A3(
			$elm$core$List$foldl,
			add,
			_Utils_Tuple2(model, _List_Nil),
			taking);
		if (!why.$) {
			var w = why.a;
			return A2(
				$author$project$Machine$andThenStep,
				A2($author$project$Machine$say, w, $author$project$Machine$limits.n),
				added);
		} else {
			return added;
		}
	});
var $elm$core$String$map = _String_map;
var $author$project$Machine$plainWords = function (said) {
	return $elm$core$String$words(
		A2(
			$elm$core$String$map,
			function (c) {
				return $elm$core$Char$isAlphaNum(c) ? c : ' ';
			},
			A2(
				$elm$core$String$filter,
				function (c) {
					return (c !== '\'') && (c !== '’');
				},
				$elm$core$String$toLower(said))));
};
var $author$project$Machine$AskPicked = {$: 4};
var $author$project$Machine$pollTalk = function (model) {
	var asking = model.d;
	var _v0 = model.e;
	if (_v0.$ === 1) {
		var d = _v0.a;
		var c = _v0.b;
		var talk = A2(
			$author$project$Machine$when,
			!asking.a_,
			_List_fromArray(
				[
					A2(
					$author$project$Machine$AskTalk,
					d,
					$author$project$Machine$cursorOf(model.e))
				]));
		var picked = A2(
			$author$project$Machine$when,
			(!asking.cC) && $author$project$Machine$quiet(model),
			_List_fromArray(
				[$author$project$Machine$AskPicked]));
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					d: _Utils_update(
						asking,
						{
							cC: asking.cC || (!_Utils_eq(picked, _List_Nil)),
							a_: asking.a_ || (!_Utils_eq(talk, _List_Nil))
						})
				}),
			_Utils_ap(talk, picked));
	} else {
		return asking.r ? _Utils_Tuple2(model, _List_Nil) : _Utils_Tuple2(
			_Utils_update(
				model,
				{
					d: _Utils_update(
						asking,
						{r: true})
				}),
			_List_fromArray(
				[$author$project$Machine$AskHerd]));
	}
};
var $author$project$Machine$promptOf = F2(
	function (model, d) {
		return A2(
			$elm$core$Maybe$andThen,
			function (p) {
				return (p.bq === 5) ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(p);
			},
			A2(
				$elm$core$Maybe$andThen,
				function ($) {
					return $.ej;
				},
				A2(
					$elm$core$Dict$get,
					$author$project$Api$terminalToString(d.a$),
					model.o)));
	});
var $elm$core$Dict$filter = F2(
	function (isGood, dict) {
		return A3(
			$elm$core$Dict$foldl,
			F3(
				function (k, v, d) {
					return A2(isGood, k, v) ? A3($elm$core$Dict$insert, k, v, d) : d;
				}),
			$elm$core$Dict$empty,
			dict);
	});
var $author$project$Machine$promptsFromHerd = function (model) {
	var _v0 = model.r;
	if (_v0.$ === 1) {
		return _Utils_Tuple2(model, _List_Nil);
	} else {
		var h = _v0.a;
		var key = function (a) {
			return $author$project$Api$terminalToString(a.cc.a$);
		};
		var blocked = A2(
			$elm$core$List$filter,
			function (a) {
				return a.bX === 1;
			},
			h.di);
		var kept = A2(
			$elm$core$Dict$filter,
			F2(
				function (t, _v2) {
					return A2(
						$elm$core$List$any,
						function (a) {
							return _Utils_eq(
								key(a),
								t);
						},
						blocked);
				}),
			model.o);
		var stale = function (a) {
			var _v1 = A2(
				$elm$core$Dict$get,
				key(a),
				kept);
			if (_v1.$ === 1) {
				return true;
			} else {
				var seen = _v1.a;
				return (!seen.d) && ((!_Utils_eq(seen.eu, a.eu)) || (A2(
					$elm$core$Maybe$withDefault,
					5,
					A2(
						$elm$core$Maybe$map,
						function ($) {
							return $.bq;
						},
						seen.ej)) === 5));
			}
		};
		var asks = A2($elm$core$List$filter, stale, blocked);
		var prompts = A3(
			$elm$core$List$foldl,
			F2(
				function (a, d) {
					return A3(
						$elm$core$Dict$insert,
						key(a),
						{
							d: true,
							ej: A2(
								$elm$core$Maybe$andThen,
								function ($) {
									return $.ej;
								},
								A2(
									$elm$core$Dict$get,
									key(a),
									kept)),
							eu: a.eu
						},
						d);
				}),
			kept,
			asks);
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{o: prompts}),
			A2(
				$elm$core$List$map,
				A2(
					$elm$core$Basics$composeR,
					function ($) {
						return $.cc;
					},
					$author$project$Machine$AskPrompt),
				asks));
	}
};
var $elm$core$Basics$round = _Basics_round;
var $elm$core$List$all = F2(
	function (isOkay, list) {
		return !A2(
			$elm$core$List$any,
			A2($elm$core$Basics$composeL, $elm$core$Basics$not, isOkay),
			list);
	});
var $author$project$Machine$FilesNotUp = {$: 6};
var $author$project$Machine$NoAgentYet = {$: 0};
var $author$project$Machine$NotConnected = {$: 1};
var $author$project$Protocol$SendOpen = F3(
	function (a, b, c) {
		return {$: 12, a: a, b: b, c: c};
	});
var $author$project$Machine$Sending = function (a) {
	return {$: 4, a: a};
};
var $author$project$Machine$isNotUploaded = function (upload) {
	if (upload.$ === 2) {
		return true;
	} else {
		return false;
	}
};
var $author$project$Api$sendBody = function (m) {
	return $elm$json$Json$Encode$object(
		_Utils_ap(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'terminal',
					$elm$json$Json$Encode$string(
						$author$project$Api$terminalToString(m.cc.a$))),
					_Utils_Tuple2(
					'words',
					$elm$json$Json$Encode$string(m.eI)),
					_Utils_Tuple2(
					'speak',
					$elm$json$Json$Encode$bool(true)),
					_Utils_Tuple2(
					'from',
					$elm$json$Json$Encode$string(m.dM))
				]),
			_Utils_eq(m.bK, _List_Nil) ? _List_Nil : _List_fromArray(
				[
					_Utils_Tuple2(
					'files',
					A2($elm$json$Json$Encode$list, $elm$json$Json$Encode$string, m.bK))
				])));
};
var $author$project$Machine$sendWords = F2(
	function (raw, before) {
		var words = $elm$core$String$trim(raw);
		var model = function () {
			var _v8 = before.a;
			switch (_v8.$) {
				case 1:
					return _Utils_update(
						before,
						{aZ: true});
				case 2:
					return _Utils_update(
						before,
						{aZ: true});
				case 3:
					return _Utils_update(
						before,
						{aZ: true});
				default:
					return before;
			}
		}();
		if ((words === '') && $elm$core$List$isEmpty(model.i)) {
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{a: $author$project$Machine$Idle}),
				$author$project$Machine$micOff(model.a));
		} else {
			if (A2(
				$elm$core$List$any,
				A2(
					$elm$core$Basics$composeR,
					function ($) {
						return $.aM;
					},
					$author$project$Machine$isUploading),
				model.i)) {
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{af: true, a: $author$project$Machine$Idle, l: words}),
					$author$project$Machine$micOff(model.a));
			} else {
				if (A2(
					$elm$core$List$any,
					A2(
						$elm$core$Basics$composeR,
						function ($) {
							return $.aM;
						},
						$author$project$Machine$isNotUploaded),
					model.i)) {
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								af: false,
								a: $author$project$Machine$Failed(
									{aw: $author$project$Machine$FilesNotUp, eI: words})
							}),
						A2(
							$elm$core$List$cons,
							$author$project$Machine$Host(
								$author$project$Protocol$Haptic(4)),
							$author$project$Machine$micOff(model.a)));
				} else {
					var _v0 = _Utils_Tuple2(model.e, model.w);
					if (!_v0.a.$) {
						var _v1 = _v0.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									a: $author$project$Machine$Failed(
										{aw: $author$project$Machine$NoAgentYet, eI: words})
								}),
							A2(
								$elm$core$List$cons,
								$author$project$Machine$Host(
									$author$project$Protocol$Haptic(4)),
								$author$project$Machine$micOff(model.a)));
					} else {
						if (_v0.b.$ === 1) {
							var _v2 = _v0.a;
							var d = _v2.a;
							var _v3 = _v0.b;
							var files = A2($elm$core$List$filterMap, $author$project$Machine$upOf, model.i);
							var _v4 = $author$project$Machine$fresh(model);
							var stream = _v4.a;
							var m1 = _v4.b;
							var _v5 = $author$project$Machine$stopFollowing(m1);
							var left = _v5.a;
							var leaveFx = _v5.b;
							var _v6 = $author$project$Machine$hush(left);
							var hushed = _v6.a;
							var hushFx = _v6.b;
							return _Utils_Tuple2(
								_Utils_update(
									hushed,
									{
										W: A2(
											$elm$core$Dict$remove,
											$author$project$Api$terminalToString(d.a$),
											model.W),
										a6: $author$project$Machine$working(model) ? (model.a6 + 1) : 0,
										n: $elm$core$Maybe$Nothing,
										af: false,
										a: $author$project$Machine$Sending(
											{
												Q: A3(
													$author$project$Machine$countYou,
													words,
													$elm$core$List$length(files),
													$author$project$Machine$logItems(model.e)),
												bK: files,
												bQ: $author$project$Machine$working(model),
												B: stream,
												p: stream,
												ai: d,
												eI: words
											})
									}),
								_Utils_ap(
									_List_fromArray(
										[
											$author$project$Machine$Host(
											A3(
												$author$project$Protocol$SendOpen,
												stream,
												A3($author$project$Api$url, model.ag, 'send', _List_Nil),
												$author$project$Api$sendBody(
													{
														cc: d,
														bK: A2(
															$elm$core$List$map,
															function ($) {
																return $.aU;
															},
															files),
														dM: model.aW,
														eI: words
													}))),
											A2(
											$author$project$Machine$Timer,
											stream,
											$elm$core$List$isEmpty(files) ? $author$project$Machine$limits.cU : $author$project$Machine$limits.cg),
											$author$project$Machine$Host(
											$author$project$Protocol$Haptic(1))
										]),
									_Utils_ap(
										$author$project$Machine$micOff(model.a),
										_Utils_ap(leaveFx, hushFx))));
						} else {
							var _v7 = _v0.a;
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{
										a: $author$project$Machine$Failed(
											{aw: $author$project$Machine$NotConnected, eI: words})
									}),
								A2(
									$elm$core$List$cons,
									$author$project$Machine$Host(
										$author$project$Protocol$Haptic(4)),
									$author$project$Machine$micOff(model.a)));
						}
					}
				}
			}
		}
	});
var $author$project$Machine$sendIfUp = function (model) {
	return (model.af && (_Utils_eq(model.a, $author$project$Machine$Idle) && A2(
		$elm$core$List$all,
		function (a) {
			return !_Utils_eq(
				$author$project$Machine$upOf(a),
				$elm$core$Maybe$Nothing);
		},
		model.i))) ? (($elm$core$List$isEmpty(model.i) && ($elm$core$String$trim(model.l) === '')) ? _Utils_Tuple2(
		_Utils_update(
			model,
			{af: false}),
		_List_Nil) : A2(
		$author$project$Machine$sendWords,
		model.l,
		_Utils_update(
			model,
			{l: ''}))) : _Utils_Tuple2(model, _List_Nil);
};
var $author$project$Machine$AgentSaid = function (a) {
	return {$: 5, a: a};
};
var $author$project$Machine$MyWords = function (a) {
	return {$: 0, a: a};
};
var $elm$core$List$partition = F2(
	function (pred, list) {
		var step = F2(
			function (x, _v0) {
				var trues = _v0.a;
				var falses = _v0.b;
				return pred(x) ? _Utils_Tuple2(
					A2($elm$core$List$cons, x, trues),
					falses) : _Utils_Tuple2(
					trues,
					A2($elm$core$List$cons, x, falses));
			});
		return A3(
			$elm$core$List$foldr,
			step,
			_Utils_Tuple2(_List_Nil, _List_Nil),
			list);
	});
var $author$project$Machine$sendingEvent = F3(
	function (s, event, model) {
		switch (event.$) {
			case 0:
				var _v1 = $author$project$Machine$fresh(model);
				var timer = _v1.a;
				var m1 = _v1.b;
				var _v2 = $author$project$Machine$fresh(m1);
				var wordsId = _v2.a;
				var m2 = _v2.b;
				var _v3 = A2(
					$elm$core$List$partition,
					function (a) {
						return A2(
							$elm$core$List$any,
							function (f) {
								return _Utils_eq(
									$elm$core$Maybe$Just(f.aU),
									A2(
										$elm$core$Maybe$map,
										function ($) {
											return $.aU;
										},
										$author$project$Machine$upOf(a)));
							},
							s.bK);
					},
					m2.i);
				var gone = _v3.a;
				var stay = _v3.b;
				var here = $author$project$Machine$logItems(m2.e);
				var mine = $author$project$Machine$MyWords(
					{Q: s.Q, bK: s.bK, aU: wordsId, c2: s.eI});
				return _Utils_Tuple2(
					_Utils_update(
						m2,
						{
							i: stay,
							e: _Utils_eq(
								A2(
									$author$project$Machine$settleMine,
									here,
									_List_fromArray(
										[mine])),
								_List_Nil) ? m2.e : A3($author$project$Machine$addMine, s.ai, mine, m2.e),
							h: $author$project$Machine$Following(
								{
									Q: s.Q,
									bi: $elm$core$List$length(s.bK),
									bk: false,
									er: s.eI,
									B: s.B,
									p: timer,
									ai: s.ai,
									eI: wordsId
								}),
							bc: A2(
								$elm$core$List$take,
								40,
								_Utils_ap(gone, m2.bc)),
							a: $author$project$Machine$Idle
						}),
					_List_fromArray(
						[
							A2($author$project$Machine$Timer, timer, $author$project$Machine$limits.bG)
						]));
			case 8:
				var text = event.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							a: $author$project$Machine$Failed(
								{
									aw: $author$project$Machine$AgentSaid(text),
									eI: s.eI
								})
						}),
					_List_fromArray(
						[
							$author$project$Machine$Host(
							$author$project$Protocol$SendClose(s.B)),
							$author$project$Machine$Host(
							$author$project$Protocol$Haptic(4))
						]));
			case 10:
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							a: $author$project$Machine$Failed(
								{aw: $author$project$Machine$ConnectionLost, eI: s.eI})
						}),
					_List_fromArray(
						[
							$author$project$Machine$Host(
							$author$project$Protocol$SendClose(s.B))
						]));
			default:
				return _Utils_Tuple2(model, _List_Nil);
		}
	});
var $author$project$Machine$sessionNote = function (status) {
	switch (status) {
		case 'working':
			return 'working';
		case 'blocked':
			return 'needs you';
		case 'done':
			return 'done';
		case 'idle':
			return 'ready';
		case 'error':
			return 'stopped';
		default:
			return '';
	}
};
var $author$project$Machine$setPicked = F2(
	function (on, a) {
		return _Utils_update(
			a,
			{cC: on});
	});
var $author$project$Machine$setUpload = F3(
	function (id, upload, model) {
		return _Utils_update(
			model,
			{
				i: A2(
					$elm$core$List$map,
					function (a) {
						return _Utils_eq(a.aU, id) ? _Utils_update(
							a,
							{aM: upload}) : a;
					},
					model.i)
			});
	});
var $elm$core$List$sortBy = _List_sortBy;
var $elm$core$List$sort = function (xs) {
	return A2($elm$core$List$sortBy, $elm$core$Basics$identity, xs);
};
var $author$project$Machine$speechProblemText = function (problem) {
	switch (problem.$) {
		case 0:
			return 'The microphone is blocked. Allow it for this page (in the app: Settings › Apps › Yo Lasso), then tap again.';
		case 1:
			return 'Speech recognition is off. Turn on Siri (in the app: allow Speech Recognition for Yo Lasso in Settings), then tap again.';
		case 2:
			return 'No microphone found.';
		case 3:
			return 'Your words can\'t be turned into text without internet. Type instead, or try again.';
		case 4:
			return 'I can\'t hear anything yet. Keep talking';
		case 5:
			return 'This browser can\'t turn speech into text. Type instead.';
		case 6:
			return 'Couldn\'t start listening. Tap to try again.';
		default:
			return 'Listening stopped.';
	}
};
var $elm$core$List$maximum = function (list) {
	if (list.b) {
		var x = list.a;
		var xs = list.b;
		return $elm$core$Maybe$Just(
			A3($elm$core$List$foldl, $elm$core$Basics$max, x, xs));
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Machine$yesNoOrLabel = F5(
	function (all, yesWords, noWords, firstWhere, byLabel) {
		if (A2($elm$core$List$member, all, yesWords)) {
			var _v0 = firstWhere(
				function (o) {
					return (!o.d4) && ((!o.eh) && A2(
						$elm$core$String$startsWith,
						'yes',
						$elm$core$String$toLower(o.dW)));
				});
			if (!_v0.$) {
				var n = _v0.a;
				return $elm$core$Maybe$Just(n);
			} else {
				return firstWhere(
					function (o) {
						return (!o.d4) && (!o.eh);
					});
			}
		} else {
			if (A2($elm$core$List$member, all, noWords)) {
				return firstWhere(
					function ($) {
						return $.d4;
					});
			} else {
				return byLabel;
			}
		}
	});
var $author$project$Machine$spokenPick = F2(
	function (q, said) {
		var yesWords = _List_fromArray(
			[
				_List_fromArray(
				['yes']),
				_List_fromArray(
				['yeah']),
				_List_fromArray(
				['yep']),
				_List_fromArray(
				['yup']),
				_List_fromArray(
				['sure']),
				_List_fromArray(
				['yes', 'please']),
				_List_fromArray(
				['go', 'ahead']),
				_List_fromArray(
				['yes', 'go', 'ahead']),
				_List_fromArray(
				['do', 'it']),
				_List_fromArray(
				['yes', 'do', 'it']),
				_List_fromArray(
				['proceed']),
				_List_fromArray(
				['allow']),
				_List_fromArray(
				['approve']),
				_List_fromArray(
				['okay']),
				_List_fromArray(
				['ok']),
				_List_fromArray(
				['yes', 'proceed'])
			]);
		var numbered = A2(
			$elm$core$List$indexedMap,
			F2(
				function (i, o) {
					return _Utils_Tuple2(i + 1, o);
				}),
			q.cA);
		var number = function (w) {
			switch (w) {
				case '1':
					return $elm$core$Maybe$Just(1);
				case 'one':
					return $elm$core$Maybe$Just(1);
				case 'won':
					return $elm$core$Maybe$Just(1);
				case '2':
					return $elm$core$Maybe$Just(2);
				case 'two':
					return $elm$core$Maybe$Just(2);
				case 'to':
					return $elm$core$Maybe$Just(2);
				case 'too':
					return $elm$core$Maybe$Just(2);
				case '3':
					return $elm$core$Maybe$Just(3);
				case 'three':
					return $elm$core$Maybe$Just(3);
				case 'tree':
					return $elm$core$Maybe$Just(3);
				case '4':
					return $elm$core$Maybe$Just(4);
				case 'four':
					return $elm$core$Maybe$Just(4);
				case 'for':
					return $elm$core$Maybe$Just(4);
				case '5':
					return $elm$core$Maybe$Just(5);
				case 'five':
					return $elm$core$Maybe$Just(5);
				case '6':
					return $elm$core$Maybe$Just(6);
				case 'six':
					return $elm$core$Maybe$Just(6);
				case '7':
					return $elm$core$Maybe$Just(7);
				case 'seven':
					return $elm$core$Maybe$Just(7);
				case '8':
					return $elm$core$Maybe$Just(8);
				case 'eight':
					return $elm$core$Maybe$Just(8);
				case '9':
					return $elm$core$Maybe$Just(9);
				case 'nine':
					return $elm$core$Maybe$Just(9);
				default:
					return $elm$core$Maybe$Nothing;
			}
		};
		var noWords = _List_fromArray(
			[
				_List_fromArray(
				['no']),
				_List_fromArray(
				['nope']),
				_List_fromArray(
				['nah']),
				_List_fromArray(
				['no', 'thanks']),
				_List_fromArray(
				['no', 'thank', 'you']),
				_List_fromArray(
				['dont']),
				_List_fromArray(
				['deny']),
				_List_fromArray(
				['reject']),
				_List_fromArray(
				['cancel'])
			]);
		var last = $elm$core$List$maximum(
			A2(
				$elm$core$List$map,
				$elm$core$Tuple$first,
				A2(
					$elm$core$List$filter,
					function (_v10) {
						var o = _v10.b;
						return !o.eh;
					},
					numbered)));
		var ordinal = function (w) {
			switch (w) {
				case 'first':
					return $elm$core$Maybe$Just(1);
				case '1st':
					return $elm$core$Maybe$Just(1);
				case 'second':
					return $elm$core$Maybe$Just(2);
				case '2nd':
					return $elm$core$Maybe$Just(2);
				case 'third':
					return $elm$core$Maybe$Just(3);
				case '3rd':
					return $elm$core$Maybe$Just(3);
				case 'fourth':
					return $elm$core$Maybe$Just(4);
				case '4th':
					return $elm$core$Maybe$Just(4);
				case 'fifth':
					return $elm$core$Maybe$Just(5);
				case '5th':
					return $elm$core$Maybe$Just(5);
				case 'sixth':
					return $elm$core$Maybe$Just(6);
				case 'seventh':
					return $elm$core$Maybe$Just(7);
				case 'eighth':
					return $elm$core$Maybe$Just(8);
				case 'ninth':
					return $elm$core$Maybe$Just(9);
				case 'last':
					return last;
				default:
					return $elm$core$Maybe$Nothing;
			}
		};
		var firstWhere = function (f) {
			return A2(
				$elm$core$Maybe$map,
				$elm$core$Tuple$first,
				$elm$core$List$head(
					A2(
						$elm$core$List$filter,
						function (_v8) {
							var o = _v8.b;
							return f(o);
						},
						numbered)));
		};
		var fill = _List_fromArray(
			['option', 'number', 'the', 'please', 'pick', 'choose', 'go', 'with', 'take', 'answer', 'its', 'lets', 'i', 'ill', 'id', 'choice', 'um', 'uh', 'like', 'want', 'say', 'okay', 'ok', 'oh', 'is', 'a', 'an', 'for', 'me']);
		var count = $elm$core$List$length(q.cA);
		var inRange = function (n) {
			return ((n >= 1) && (_Utils_cmp(n, count) < 1)) ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
		};
		var all = $author$project$Machine$plainWords(said);
		var left = A2(
			$elm$core$List$filter,
			function (w) {
				return !A2($elm$core$List$member, w, fill);
			},
			all);
		var said_ = A2($elm$core$String$join, ' ', all);
		var byLabel = function () {
			var fits = A2(
				$elm$core$List$filter,
				function (_v7) {
					var o = _v7.b;
					var l = A2(
						$elm$core$String$join,
						' ',
						$author$project$Machine$plainWords(o.dW));
					return (!o.eh) && ((l !== '') && (_Utils_eq(l, said_) || (($elm$core$String$length(said_) >= 4) && A2($elm$core$String$startsWith, said_, l))));
				},
				numbered);
			if (fits.b && (!fits.b.b)) {
				var _v6 = fits.a;
				var n = _v6.a;
				return $elm$core$Maybe$Just(n);
			} else {
				return $elm$core$Maybe$Nothing;
			}
		}();
		_v0$2:
		while (true) {
			if (left.b) {
				if (!left.b.b) {
					var w = left.a;
					var _v1 = number(w);
					if (!_v1.$) {
						var n = _v1.a;
						return inRange(n);
					} else {
						var _v2 = ordinal(w);
						if (!_v2.$) {
							var n = _v2.a;
							return inRange(n);
						} else {
							return A5($author$project$Machine$yesNoOrLabel, all, yesWords, noWords, firstWhere, byLabel);
						}
					}
				} else {
					if ((left.b.a === 'one') && (!left.b.b.b)) {
						var w = left.a;
						var _v3 = left.b;
						var _v4 = ordinal(w);
						if (!_v4.$) {
							var n = _v4.a;
							return inRange(n);
						} else {
							return A5($author$project$Machine$yesNoOrLabel, all, yesWords, noWords, firstWhere, byLabel);
						}
					} else {
						break _v0$2;
					}
				}
			} else {
				break _v0$2;
			}
		}
		return A5($author$project$Machine$yesNoOrLabel, all, yesWords, noWords, firstWhere, byLabel);
	});
var $author$project$Machine$stoppedFixing = F2(
	function (f, model) {
		var _v0 = $author$project$Machine$fresh(model);
		var phrase = _v0.a;
		var m = _v0.b;
		return _Utils_Tuple2(
			_Utils_update(
				m,
				{
					a: $author$project$Machine$Fixing(
						_Utils_update(
							f,
							{
								c: {
									aD: $author$project$Machine$wordsOf(f.c),
									m: _List_Nil
								},
								aT: false,
								_: false,
								at: phrase,
								ay: ''
							}))
				}),
			A2($author$project$Machine$phraseNow, true, f));
	});
var $author$project$Machine$stopListening = function (model) {
	var _v0 = model.a;
	switch (_v0.$) {
		case 1:
			var l = _v0.a;
			return A3($author$project$Machine$keepWords, '', l.c, model);
		case 2:
			var f = _v0.a;
			return A3($author$project$Machine$keepWords, '', f.c, model);
		case 3:
			var f = _v0.a;
			return f._ ? A2(
				$author$project$Machine$andAlso,
				_List_fromArray(
					[
						$author$project$Machine$Host($author$project$Protocol$SpeechAbort)
					]),
				A2($author$project$Machine$stoppedFixing, f, model)) : _Utils_Tuple2(model, _List_Nil);
		default:
			return _Utils_Tuple2(model, _List_Nil);
	}
};
var $author$project$Machine$submitTyped = function (model) {
	if (($elm$core$String$trim(model.l) === '') && $elm$core$List$isEmpty(model.i)) {
		return _Utils_Tuple2(model, _List_Nil);
	} else {
		var _v0 = model.a;
		if (!_v0.$) {
			return A2(
				$author$project$Machine$sendWords,
				model.l,
				_Utils_update(
					model,
					{aZ: false, l: ''}));
		} else {
			return _Utils_Tuple2(model, _List_Nil);
		}
	}
};
var $author$project$Machine$tapped = F2(
	function (l, model) {
		return ((!$elm$core$List$isEmpty(model.i)) && ($author$project$Machine$wordsOf(l.c) === '')) ? A2($author$project$Machine$sendWords, '', model) : _Utils_Tuple2(
			_Utils_update(
				model,
				{
					a: $author$project$Machine$Listening(
						_Utils_update(
							l,
							{av: $author$project$Machine$Tapped}))
				}),
			_List_Nil);
	});
var $author$project$Machine$undoFor = 2500;
var $author$project$Machine$withPieces = F2(
	function (raw, heard) {
		var pieces = A2(
			$elm$core$List$filter,
			A2(
				$elm$core$Basics$composeR,
				$elm$core$String$trim,
				$elm$core$Basics$neq('')),
			raw);
		var first = function (ps) {
			return $elm$core$List$head(
				$elm$core$String$words(
					$elm$core$String$toLower(
						$author$project$Machine$joinHeard(ps))));
		};
		var count = function (ps) {
			return $elm$core$List$length(
				A2(
					$elm$core$List$filter,
					$elm$core$Basics$neq(''),
					$elm$core$String$words(
						$author$project$Machine$joinHeard(ps))));
		};
		if (!count(pieces)) {
			return heard;
		} else {
			if (_Utils_cmp(
				count(pieces),
				count(heard.m)) > -1) {
				return _Utils_update(
					heard,
					{m: pieces});
			} else {
				if (_Utils_eq(
					first(pieces),
					first(heard.m))) {
					return heard;
				} else {
					var _v0 = $elm$core$List$reverse(heard.m);
					if (_v0.b) {
						var lastPiece = _v0.a;
						var earlier = _v0.b;
						return ((!_Utils_eq(earlier, _List_Nil)) && _Utils_eq(
							first(pieces),
							first(
								_List_fromArray(
									[lastPiece])))) ? ((_Utils_cmp(
							count(pieces),
							count(
								_List_fromArray(
									[lastPiece]))) > -1) ? _Utils_update(
							heard,
							{
								m: _Utils_ap(
									$elm$core$List$reverse(earlier),
									pieces)
							}) : heard) : _Utils_update(
							heard,
							{
								m: _Utils_ap(heard.m, pieces)
							});
					} else {
						return _Utils_update(
							heard,
							{m: pieces});
					}
				}
			}
		}
	});
var $author$project$Machine$withSheet = F2(
	function (model, f) {
		var _v0 = model.g;
		if (_v0.$ === 4) {
			var a = _v0.a;
			var _v1 = A2($author$project$Machine$promptOf, model, a.cc);
			if (!_v1.$) {
				var p = _v1.a;
				return A3(f, a, p, model);
			} else {
				return _Utils_Tuple2(model, _List_Nil);
			}
		} else {
			return _Utils_Tuple2(model, _List_Nil);
		}
	});
var $author$project$Machine$workTimer = function (work) {
	switch (work.$) {
		case 2:
			var t = work.a;
			return $elm$core$Maybe$Just(t);
		case 3:
			var t = work.a;
			return $elm$core$Maybe$Just(t);
		case 4:
			var t = work.a;
			return $elm$core$Maybe$Just(t);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Machine$WorkFading = function (a) {
	return {$: 3, a: a};
};
var $author$project$Machine$WorkFolding = function (a) {
	return {$: 4, a: a};
};
var $elm$core$Tuple$mapBoth = F3(
	function (funcA, funcB, _v0) {
		var x = _v0.a;
		var y = _v0.b;
		return _Utils_Tuple2(
			funcA(x),
			funcB(y));
	});
var $author$project$Machine$workTimerFired = F2(
	function (id, model) {
		if (_Utils_eq(
			model.am,
			$elm$core$Maybe$Just(id))) {
			var _v0 = $author$project$Machine$fresh(
				_Utils_update(
					model,
					{am: $elm$core$Maybe$Nothing}));
			var t = _v0.a;
			var m = _v0.b;
			var look = _Utils_Tuple2(
				_Utils_update(
					m,
					{
						aq: $elm$core$Maybe$Just(t)
					}),
				_List_fromArray(
					[
						A2($author$project$Machine$Timer, t, $author$project$Machine$limits.da)
					]));
			var _v1 = $author$project$Machine$destOf(m);
			if (!_v1.$) {
				var d = _v1.a;
				return (m.X || $author$project$Machine$working(m)) ? look : A3(
					$elm$core$Tuple$mapBoth,
					function (x) {
						return _Utils_update(
							x,
							{X: true});
					},
					$elm$core$List$cons(
						A2($author$project$Machine$askDoing, m, d)),
					look);
			} else {
				return look;
			}
		} else {
			if (_Utils_eq(
				model.aq,
				$elm$core$Maybe$Just(id))) {
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{aq: $elm$core$Maybe$Nothing}),
					_List_Nil);
			} else {
				var next = F2(
					function (work, ms) {
						var _v3 = $author$project$Machine$fresh(model);
						var t = _v3.a;
						var m = _v3.b;
						return _Utils_Tuple2(
							_Utils_update(
								m,
								{
									I: work(t)
								}),
							_List_fromArray(
								[
									A2($author$project$Machine$Timer, t, ms)
								]));
					});
				var _v2 = model.I;
				switch (_v2.$) {
					case 2:
						return A2(next, $author$project$Machine$WorkFading, $author$project$Machine$limits.c8);
					case 3:
						return A2(next, $author$project$Machine$WorkFolding, $author$project$Machine$limits.c9);
					case 4:
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{I: $author$project$Machine$NoWork}),
							_List_Nil);
					default:
						return _Utils_Tuple2(model, _List_Nil);
				}
			}
		}
	});
var $author$project$Machine$finish = F2(
	function (l, model) {
		var _v86 = l.aX;
		if (!_v86.$) {
			return A2($author$project$Machine$settle, l.c, model);
		} else {
			var _v87 = $author$project$Machine$fresh(model);
			var id = _v87.a;
			var m = _v87.b;
			return _Utils_Tuple2(
				_Utils_update(
					m,
					{
						a: $author$project$Machine$Finishing(
							{c: l.c, p: id})
					}),
				_List_fromArray(
					[
						$author$project$Machine$Host($author$project$Protocol$SpeechStop),
						A2($author$project$Machine$Timer, id, $author$project$Machine$limits.cq)
					]));
		}
	});
var $author$project$Machine$fromHost = F2(
	function (message, model) {
		switch (message.$) {
			case 17:
				var bottom = message.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{aE: bottom}),
					_List_Nil);
			case 0:
				var _v63 = model.a;
				if (_v63.$ === 1) {
					var l = _v63.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								a: $author$project$Machine$Listening(
									_Utils_update(
										l,
										{aX: $author$project$Machine$Open}))
							}),
						_List_Nil);
				} else {
					return _Utils_Tuple2(model, _List_Nil);
				}
			case 1:
				var pieces = message.a;
				var _v64 = model.a;
				switch (_v64.$) {
					case 1:
						var l = _v64.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									a: $author$project$Machine$Listening(
										_Utils_update(
											l,
											{
												bj: false,
												c: A2($author$project$Machine$withPieces, pieces, l.c),
												aX: $author$project$Machine$Open
											}))
								}),
							_List_Nil);
					case 2:
						var f = _v64.a;
						var _v65 = $author$project$Machine$fresh(model);
						var id = _v65.a;
						var m = _v65.b;
						return _Utils_Tuple2(
							_Utils_update(
								m,
								{
									a: $author$project$Machine$Finishing(
										{
											c: A2($author$project$Machine$withPieces, pieces, f.c),
											p: id
										})
								}),
							_List_fromArray(
								[
									A2($author$project$Machine$Timer, id, $author$project$Machine$limits.cr)
								]));
					case 3:
						var f = _v64.a;
						var heard = A2($author$project$Machine$withPieces, pieces, f.c);
						if (!f.aT) {
							return _Utils_Tuple2(model, _List_Nil);
						} else {
							if ((_Utils_cmp(
								$elm$core$List$length(heard.m),
								$elm$core$List$length(f.c.m)) > 0) && (!_Utils_eq(f.c.m, _List_Nil))) {
								var _v66 = $author$project$Machine$fresh(model);
								var phrase = _v66.a;
								var m = _v66.b;
								var next = _Utils_update(
									f,
									{
										c: heard,
										at: phrase,
										ay: $author$project$Machine$joinHeard(f.c.m)
									});
								return _Utils_Tuple2(
									_Utils_update(
										m,
										{
											a: $author$project$Machine$Fixing(next)
										}),
									_Utils_ap(
										A2($author$project$Machine$phraseNow, true, f),
										A2($author$project$Machine$phraseNow, false, next)));
							} else {
								var fixed = _Utils_update(
									f,
									{c: heard});
								return _Utils_Tuple2(
									_Utils_update(
										model,
										{
											a: $author$project$Machine$Fixing(fixed)
										}),
									A2($author$project$Machine$phraseNow, false, fixed));
							}
						}
					default:
						return _Utils_Tuple2(model, _List_Nil);
				}
			case 2:
				var carried = function (h) {
					return {
						aD: $author$project$Machine$wordsOf(h),
						m: _List_Nil
					};
				};
				var _v67 = model.a;
				switch (_v67.$) {
					case 1:
						var l = _v67.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									a: $author$project$Machine$Listening(
										_Utils_update(
											l,
											{
												c: carried(l.c)
											}))
								}),
							_List_Nil);
					case 2:
						var f = _v67.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									a: $author$project$Machine$Finishing(
										_Utils_update(
											f,
											{
												c: carried(f.c)
											}))
								}),
							_List_Nil);
					case 3:
						var f = _v67.a;
						var _v68 = $author$project$Machine$fresh(model);
						var phrase = _v68.a;
						var m = _v68.b;
						return _Utils_Tuple2(
							_Utils_update(
								m,
								{
									a: $author$project$Machine$Fixing(
										_Utils_update(
											f,
											{
												c: carried(f.c),
												at: phrase,
												ay: ''
											}))
								}),
							A2($author$project$Machine$phraseNow, true, f));
					default:
						return _Utils_Tuple2(model, _List_Nil);
				}
			case 3:
				var _v69 = model.a;
				switch (_v69.$) {
					case 1:
						var l = _v69.a;
						return A3($author$project$Machine$keepWords, 'Listening stopped.', l.c, model);
					case 3:
						var f = _v69.a;
						return A2($author$project$Machine$stoppedFixing, f, model);
					case 2:
						var f = _v69.a;
						return A2($author$project$Machine$settle, f.c, model);
					default:
						return _Utils_Tuple2(model, _List_Nil);
				}
			case 4:
				if (message.a.$ === 4) {
					var _v70 = message.a;
					var _v71 = model.a;
					if (_v71.$ === 1) {
						var l = _v71.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									a: $author$project$Machine$Listening(
										_Utils_update(
											l,
											{
												bj: $author$project$Machine$wordsOf(l.c) === ''
											}))
								}),
							_List_Nil);
					} else {
						return _Utils_Tuple2(model, _List_Nil);
					}
				} else {
					var problem = message.a;
					var _v72 = model.a;
					switch (_v72.$) {
						case 1:
							var l = _v72.a;
							return A3(
								$author$project$Machine$keepWords,
								$author$project$Machine$speechProblemText(problem),
								l.c,
								model);
						case 3:
							var f = _v72.a;
							return function (_v73) {
								var m = _v73.a;
								var fx = _v73.b;
								return A2(
									$author$project$Machine$andAlso,
									fx,
									A3(
										$author$project$Machine$say,
										$author$project$Machine$speechProblemText(problem),
										$author$project$Machine$limits.n,
										m));
							}(
								A2($author$project$Machine$stoppedFixing, f, model));
						case 2:
							var f = _v72.a;
							return A2($author$project$Machine$settle, f.c, model);
						default:
							return _Utils_Tuple2(model, _List_Nil);
					}
				}
			case 5:
				return _Utils_Tuple2(model, _List_Nil);
			case 6:
				var clip = message.a;
				var seconds = message.b;
				var _v74 = model.c5;
				if (_v74.$ === 1) {
					var r = _v74.a;
					if (_Utils_eq(r.aI.aU, clip)) {
						var ms = A2(
							$elm$core$Maybe$withDefault,
							$author$project$Machine$limits.bI,
							A2(
								$elm$core$Maybe$map,
								function (s) {
									return $elm$core$Basics$round(s * 1000) + $author$project$Machine$limits.b7;
								},
								seconds));
						var _v75 = $author$project$Machine$fresh(model);
						var id = _v75.a;
						var m = _v75.b;
						return _Utils_Tuple2(
							_Utils_update(
								m,
								{
									c5: $author$project$Machine$Reading(
										_Utils_update(
											r,
											{
												by: $author$project$Machine$Playing(id)
											}))
								}),
							_List_fromArray(
								[
									A2(
									$author$project$Machine$Timer,
									id,
									A2($elm$core$Basics$min, ms, $author$project$Machine$limits.bI))
								]));
					} else {
						return _Utils_Tuple2(model, _List_Nil);
					}
				} else {
					return _Utils_Tuple2(model, _List_Nil);
				}
			case 7:
				var clip = message.a;
				return A3($author$project$Machine$nextClipIf, clip, $elm$core$Maybe$Nothing, model);
			case 8:
				if (!message.b) {
					var clip = message.a;
					var _v76 = message.b;
					return A3(
						$author$project$Machine$nextClipIf,
						clip,
						$elm$core$Maybe$Just('Tap the speaker once to hear replies.'),
						model);
				} else {
					var clip = message.a;
					return A3(
						$author$project$Machine$nextClipIf,
						clip,
						$elm$core$Maybe$Just('Couldn\'t read that out loud.'),
						model);
				}
			case 9:
				var stream = message.a;
				var event = message.b;
				var _v77 = _Utils_Tuple2(model.a, model.h);
				if (_v77.a.$ === 4) {
					var s = _v77.a.a;
					return _Utils_eq(s.B, stream) ? A3($author$project$Machine$sendingEvent, s, event, model) : A3($author$project$Machine$followingEventIf, stream, event, model);
				} else {
					return A3($author$project$Machine$followingEventIf, stream, event, model);
				}
			case 10:
				var stream = message.a;
				var status = message.b;
				var trouble = function () {
					if (!status.$) {
						var code = status.a;
						return A2(
							$elm$core$Maybe$withDefault,
							model.w,
							A2(
								$elm$core$Maybe$map,
								$author$project$Machine$Offline,
								$author$project$Machine$troubleOf(
									$elm$http$Http$BadStatus(code))));
					} else {
						return $author$project$Machine$Offline(0);
					}
				}();
				var _v78 = _Utils_Tuple2(model.a, model.h);
				if (_v78.a.$ === 4) {
					var s = _v78.a.a;
					return _Utils_eq(s.B, stream) ? _Utils_Tuple2(
						_Utils_update(
							model,
							{
								w: trouble,
								a: $author$project$Machine$Failed(
									{
										aw: _Utils_eq(
											trouble,
											$author$project$Machine$Offline(1)) ? $author$project$Machine$LinkNoLongerWorks : $author$project$Machine$ConnectionLost,
										eI: s.eI
									})
							}),
						_List_fromArray(
							[
								$author$project$Machine$Host(
								$author$project$Protocol$Haptic(4))
							])) : A3($author$project$Machine$lostAnswer, stream, trouble, model);
				} else {
					return A3($author$project$Machine$lostAnswer, stream, trouble, model);
				}
			case 11:
				var stream = message.a;
				var _v80 = _Utils_Tuple2(model.a, model.h);
				if (_v80.a.$ === 4) {
					var s = _v80.a.a;
					return _Utils_eq(s.B, stream) ? _Utils_Tuple2(
						_Utils_update(
							model,
							{
								a: $author$project$Machine$Failed(
									{aw: $author$project$Machine$ConnectionLost, eI: s.eI})
							}),
						_List_Nil) : A2($author$project$Machine$endFollowingIf, stream, model);
				} else {
					return A2($author$project$Machine$endFollowingIf, stream, model);
				}
			case 12:
				var probe = message.a;
				var ok = message.b;
				var _v81 = model.Z;
				if (_v81.$ === 1) {
					var computer = _v81.a;
					var id = _v81.b;
					return (!_Utils_eq(id, probe)) ? _Utils_Tuple2(model, _List_Nil) : (ok ? _Utils_Tuple2(
						_Utils_update(
							model,
							{Z: $author$project$Machine$Staying}),
						_List_fromArray(
							[
								$author$project$Machine$Host(
								$author$project$Protocol$Go(
									$author$project$Api$linkToString(computer.d$)))
							])) : _Utils_Tuple2(
						_Utils_update(
							model,
							{
								Z: $author$project$Machine$CouldntReach(computer)
							}),
						_List_Nil));
				} else {
					return _Utils_Tuple2(model, _List_Nil);
				}
			case 13:
				if (!message.a) {
					var _v82 = $author$project$Machine$hush(
						_Utils_update(
							model,
							{bF: 1}));
					var hushed = _v82.a;
					var fx = _v82.b;
					return A2(
						$author$project$Machine$andAlso,
						fx,
						function () {
							var _v83 = hushed.a;
							switch (_v83.$) {
								case 1:
									var l = _v83.a;
									return A3($author$project$Machine$keepWords, '', l.c, hushed);
								case 2:
									var f = _v83.a;
									return A2($author$project$Machine$settle, f.c, hushed);
								default:
									return _Utils_Tuple2(hushed, _List_Nil);
							}
						}());
				} else {
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								d: {
									r: true,
									cC: false,
									a_: !_Utils_eq(
										$author$project$Machine$destOf(model),
										$elm$core$Maybe$Nothing)
								},
								e: $author$project$Machine$forgetCursor(model.e),
								bF: 0
							}),
						A2(
							$elm$core$List$cons,
							$author$project$Machine$AskHerd,
							A2(
								$elm$core$Maybe$withDefault,
								_List_Nil,
								A2(
									$elm$core$Maybe$map,
									function (d) {
										return _List_fromArray(
											[
												A2($author$project$Machine$AskTalk, d, $elm$core$Maybe$Nothing)
											]);
									},
									$author$project$Machine$destOf(model)))));
				}
			case 14:
				if (message.a) {
					return _Utils_Tuple2(model, _List_Nil);
				} else {
					return A3(
						$author$project$Machine$say,
						'Couldn\'t copy. Hold your finger on the words to select them.',
						$author$project$Machine$limits.n,
						_Utils_update(
							model,
							{aO: $elm$core$Maybe$Nothing}));
				}
			case 18:
				var off = message.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{bz: off}),
					_List_Nil);
			case 15:
				return A2($author$project$Machine$step, $author$project$Machine$PressDown, model);
			case 16:
				var ms = message.a;
				var _v84 = _Utils_Tuple2(model.a, ms);
				if ((_v84.a.$ === 1) && (!_v84.b.$)) {
					var l = _v84.a.a;
					var down = _v84.b.a;
					return _Utils_eq(l.av, $author$project$Machine$Tapped) ? A2($author$project$Machine$step, $author$project$Machine$PressUp, model) : ((_Utils_cmp(down, $author$project$Machine$limits.bN) < 0) ? A2($author$project$Machine$tapped, l, model) : A2($author$project$Machine$finish, l, model));
				} else {
					return A2($author$project$Machine$step, $author$project$Machine$PressUp, model);
				}
			case 19:
				var id = message.a;
				var part = message.b;
				var _v85 = A2(
					$elm$core$List$filter,
					function (a) {
						return _Utils_eq(a.aU, id);
					},
					model.i);
				if (_v85.b) {
					var upload = _v85.a.aM;
					return $author$project$Machine$isUploading(upload) ? _Utils_Tuple2(
						A3(
							$author$project$Machine$setUpload,
							id,
							$author$project$Machine$Uploading(part),
							model),
						_List_Nil) : _Utils_Tuple2(model, _List_Nil);
				} else {
					return _Utils_Tuple2(model, _List_Nil);
				}
			case 20:
				var id = message.a;
				var ref = message.b;
				return $author$project$Machine$sendIfUp(
					A3(
						$author$project$Machine$setUpload,
						id,
						$author$project$Machine$Uploaded(ref),
						model));
			case 21:
				var id = message.a;
				var why = message.b;
				var failed = A3(
					$author$project$Machine$setUpload,
					id,
					$author$project$Machine$NotUploaded(
						$author$project$Machine$firstOf(
							_List_fromArray(
								[why, 'Didn\'t upload.']))),
					model);
				return (A2(
					$elm$core$List$any,
					function (a) {
						return _Utils_eq(a.aU, id);
					},
					model.i) && model.af) ? A2(
					$author$project$Machine$andAlso,
					_List_fromArray(
						[
							$author$project$Machine$Host(
							$author$project$Protocol$Haptic(4))
						]),
					A3(
						$author$project$Machine$say,
						'A file didn\'t upload. Tap it to try again, or remove it.',
						$author$project$Machine$limits.n,
						_Utils_update(
							failed,
							{af: false}))) : _Utils_Tuple2(failed, _List_Nil);
			default:
				return _Utils_Tuple2(model, _List_Nil);
		}
	});
var $author$project$Machine$heardAnswer = F4(
	function (words, a, p, model) {
		var _v58 = _Utils_Tuple2(
			a.G,
			A2($author$project$Machine$currentQuestion, a, p));
		if (_v58.a.$ === 1) {
			var _v59 = _v58.a;
			return _Utils_Tuple2(model, _List_Nil);
		} else {
			if (!_v58.b.$) {
				var q = _v58.b.a;
				var wait = F3(
					function (part, label, number) {
						var _v61 = $author$project$Machine$fresh(model);
						var timer = _v61.a;
						var m = _v61.b;
						return _Utils_Tuple2(
							_Utils_update(
								m,
								{
									g: $author$project$Machine$AnswerSheet(
										_Utils_update(
											a,
											{
												U: $elm$core$Maybe$Just(
													{c: words, dW: label, ec: number, cB: part, p: timer}),
												G: $author$project$Machine$Choosing
											}))
								}),
							_List_fromArray(
								[
									A2($author$project$Machine$Timer, timer, $author$project$Machine$undoFor),
									$author$project$Machine$Host(
									$author$project$Protocol$Haptic(0))
								]));
					});
				var sends = A2(
					$elm$core$List$member,
					A2(
						$elm$core$String$join,
						' ',
						$author$project$Machine$plainWords(words)),
					_List_fromArray(
						['send', 'send it', 'done', 'thats it', 'thats all', 'submit']));
				var _v60 = A2($author$project$Machine$spokenPick, q, words);
				if (!_v60.$) {
					var n = _v60.a;
					return q.d0 ? A4($author$project$Machine$answerPick, n, a, p, model) : A3(
						wait,
						$author$project$Api$Pick(n),
						A2(
							$elm$core$Maybe$withDefault,
							'',
							A2(
								$elm$core$Maybe$map,
								function ($) {
									return $.dW;
								},
								$elm$core$List$head(
									A2($elm$core$List$drop, n - 1, q.cA)))),
						n);
				} else {
					return (q.d0 && (sends && (!_Utils_eq(a.N, _List_Nil)))) ? A2($author$project$Machine$step, $author$project$Machine$AnswerSendTicks, model) : A3(
						wait,
						$author$project$Api$Words(words),
						words,
						0);
				}
			} else {
				return _Utils_Tuple2(model, _List_Nil);
			}
		}
	});
var $author$project$Machine$settle = F2(
	function (heard, model) {
		return (($author$project$Machine$wordsOf(heard) !== '') && $author$project$Machine$isAnswering(model)) ? A2(
			$author$project$Machine$andAlso,
			_List_fromArray(
				[
					$author$project$Machine$Host($author$project$Protocol$SpeechAbort)
				]),
			A2(
				$author$project$Machine$withSheet,
				_Utils_update(
					model,
					{a: $author$project$Machine$Idle}),
				$author$project$Machine$heardAnswer(
					$author$project$Machine$wordsOf(heard)))) : (($author$project$Machine$wordsOf(heard) === '') ? A2(
			$author$project$Machine$andAlso,
			_List_fromArray(
				[
					$author$project$Machine$Host($author$project$Protocol$SpeechAbort)
				]),
			A3(
				$author$project$Machine$say,
				'I didn\'t hear anything. Tap to try again.',
				$author$project$Machine$limits.n,
				_Utils_update(
					model,
					{a: $author$project$Machine$Idle}))) : A2(
			$author$project$Machine$andAlso,
			_List_fromArray(
				[
					$author$project$Machine$Host($author$project$Protocol$SpeechAbort)
				]),
			A2(
				$author$project$Machine$sendWords,
				$author$project$Machine$wordsOf(heard),
				model)));
	});
var $author$project$Machine$step = F2(
	function (msg, model) {
		step:
		while (true) {
			switch (msg.$) {
				case 0:
					var message = msg.a;
					return A2($author$project$Machine$fromHost, message, model);
				case 1:
					var id = msg.a;
					return A2(
						$elm$core$List$member,
						$elm$core$Maybe$Just(id),
						_List_fromArray(
							[
								model.am,
								model.aq,
								$author$project$Machine$workTimer(model.I)
							])) ? A2($author$project$Machine$workTimerFired, id, model) : A2($author$project$Machine$timerFired, id, model);
				case 63:
					var _v15 = $author$project$Machine$destOf(model);
					if (!_v15.$) {
						var d = _v15.a;
						return (model.X || ((!_Utils_eq(model.am, $elm$core$Maybe$Nothing)) || $author$project$Machine$working(model))) ? _Utils_Tuple2(model, _List_Nil) : _Utils_Tuple2(
							_Utils_update(
								model,
								{X: true}),
							_List_fromArray(
								[
									A2($author$project$Machine$askDoing, model, d)
								]));
					} else {
						return _Utils_Tuple2(model, _List_Nil);
					}
				case 64:
					var t = msg.a;
					var result = msg.b;
					return A3(
						$author$project$Machine$gotDoing,
						t,
						result,
						_Utils_update(
							model,
							{X: false}));
				case 65:
					var t = msg.a;
					var result = msg.b;
					if (!result.$) {
						var s = result.a;
						return _Utils_Tuple2(
							A5(
								$author$project$Machine$heardLive,
								false,
								t,
								s.bX === 'working',
								$author$project$Work$lineFromScreen(s.c2),
								_Utils_update(
									model,
									{X: false})),
							_List_Nil);
					} else {
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{X: false}),
							_List_Nil);
					}
				case 2:
					return $author$project$Machine$pollTalk(model);
				case 3:
					return model.d.r ? _Utils_Tuple2(model, _List_Nil) : _Utils_Tuple2(
						_Utils_update(
							model,
							{
								d: A2($author$project$Machine$setHerd, true, model.d)
							}),
						_List_fromArray(
							[$author$project$Machine$AskHerd]));
				case 4:
					var result = msg.a;
					return A2(
						$author$project$Machine$andThenStep,
						$author$project$Machine$promptsFromHerd,
						A2(
							$author$project$Machine$gotHerd,
							result,
							_Utils_update(
								model,
								{
									d: A2($author$project$Machine$setHerd, false, model.d),
									bD: false
								})));
				case 53:
					var t = msg.a;
					var result = msg.b;
					return A3($author$project$Machine$gotPrompt, t, result, model);
				case 54:
					var d = msg.a;
					return A2($author$project$Machine$openAnswer, d, model);
				case 55:
					var n = msg.a;
					return A2(
						$author$project$Machine$withSheet,
						model,
						$author$project$Machine$answerPick(n));
				case 56:
					var s = msg.a;
					return A2(
						$author$project$Machine$withSheet,
						model,
						F3(
							function (a, _v17, m) {
								return _Utils_Tuple2(
									_Utils_update(
										m,
										{
											g: $author$project$Machine$AnswerSheet(
												_Utils_update(
													a,
													{l: s}))
										}),
									_List_Nil);
							}));
				case 57:
					return A2(
						$author$project$Machine$withSheet,
						model,
						F3(
							function (a, p, m) {
								return (($elm$core$String$trim(a.l) === '') || _Utils_eq(a.G, $author$project$Machine$Posting)) ? _Utils_Tuple2(m, _List_Nil) : A5(
									$author$project$Machine$advance,
									$author$project$Api$Words(
										$elm$core$String$trim(a.l)),
									$elm$core$String$trim(a.l),
									a,
									p,
									m);
							}));
				case 58:
					return A2(
						$author$project$Machine$withSheet,
						model,
						F3(
							function (a, p, m) {
								if (_Utils_eq(a.N, _List_Nil) || _Utils_eq(a.G, $author$project$Machine$Posting)) {
									return _Utils_Tuple2(m, _List_Nil);
								} else {
									var ticks = $elm$core$List$sort(a.N);
									var labels = A2(
										$elm$core$Maybe$withDefault,
										_List_Nil,
										A2(
											$elm$core$Maybe$map,
											function (q) {
												return A2(
													$elm$core$List$filterMap,
													function (n) {
														return A2(
															$elm$core$Maybe$map,
															function ($) {
																return $.dW;
															},
															$elm$core$List$head(
																A2($elm$core$List$drop, n - 1, q.cA)));
													},
													ticks);
											},
											A2($author$project$Machine$currentQuestion, a, p)));
									return A5(
										$author$project$Machine$advance,
										$author$project$Api$Picks(ticks),
										A2($elm$core$String$join, ', ', labels),
										a,
										p,
										m);
								}
							}));
				case 59:
					var i = msg.a;
					return A2(
						$author$project$Machine$withSheet,
						model,
						F3(
							function (a, _v18, m) {
								return ((_Utils_cmp(i, a.dn) < 0) && (!_Utils_eq(a.G, $author$project$Machine$Posting))) ? _Utils_Tuple2(
									_Utils_update(
										m,
										{
											g: $author$project$Machine$AnswerSheet(
												_Utils_update(
													a,
													{
														dk: A2($elm$core$List$take, i, a.dk),
														dn: i,
														ak: A2($elm$core$List$take, i, a.ak),
														U: $elm$core$Maybe$Nothing,
														G: $author$project$Machine$Choosing,
														N: _List_Nil
													}))
										}),
									_List_Nil) : _Utils_Tuple2(m, _List_Nil);
							}));
				case 60:
					return A2(
						$author$project$Machine$withSheet,
						model,
						F3(
							function (a, _v19, m) {
								return _Utils_Tuple2(
									_Utils_update(
										m,
										{
											g: $author$project$Machine$AnswerSheet(
												_Utils_update(
													a,
													{U: $elm$core$Maybe$Nothing}))
										}),
									A2(
										$author$project$Machine$when,
										!_Utils_eq(a.U, $elm$core$Maybe$Nothing),
										_List_fromArray(
											[
												$author$project$Machine$Host(
												$author$project$Protocol$Haptic(2))
											])));
							}));
				case 61:
					var _v20 = model.g;
					if (_v20.$ === 4) {
						var a = _v20.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									an: $author$project$Machine$Watching(
										{d: true, cc: a.cc, aH: a.cc.aH, F: 'Connecting…', cR: $elm$core$Maybe$Nothing, a$: a.cc.a$}),
									g: $author$project$Machine$Closed
								}),
							_List_fromArray(
								[
									$author$project$Machine$AskScreen(a.cc)
								]));
					} else {
						return _Utils_Tuple2(model, _List_Nil);
					}
				case 62:
					var t = msg.a;
					var result = msg.b;
					return A3($author$project$Machine$gotAnswer, t, result, model);
				case 5:
					var t = msg.a;
					var result = msg.b;
					return A3(
						$author$project$Machine$gotTalk,
						t,
						result,
						_Utils_update(
							model,
							{
								d: A2($author$project$Machine$setTalk, false, model.d)
							}));
				case 6:
					var result = msg.a;
					return A2(
						$author$project$Machine$gotPicked,
						result,
						_Utils_update(
							model,
							{
								d: A2($author$project$Machine$setPicked, false, model.d)
							}));
				case 7:
					var result = msg.a;
					if (!result.$) {
						var list = result.a;
						return model.aj ? $author$project$Machine$connected(
							_Utils_update(
								model,
								{
									dP: $author$project$Machine$firstOf(
										_List_fromArray(
											[list.dP, model.dP]))
								})) : $author$project$Machine$connected(
							_Utils_update(
								model,
								{
									dw: A2($elm$core$Maybe$withDefault, model.dw, list.dw)
								}));
					} else {
						var e = result.a;
						return _Utils_Tuple2(
							A2($author$project$Machine$failedToReach, e, model),
							_List_Nil);
					}
				case 8:
					var result = msg.a;
					if (!result.$) {
						return _Utils_Tuple2(model, _List_Nil);
					} else {
						var e = result.a;
						return _Utils_Tuple2(
							A2($author$project$Machine$failedToReach, e, model),
							_List_Nil);
					}
				case 9:
					var _v23 = model.a;
					switch (_v23.$) {
						case 0:
							return ($elm$core$String$trim(model.l) === '') ? A2($author$project$Machine$listen, $author$project$Machine$noneHeard, model) : _Utils_Tuple2(model, _List_Nil);
						case 5:
							var f = _v23.a;
							return A2(
								$author$project$Machine$listen,
								{aD: f.eI, m: _List_Nil},
								model);
						default:
							return _Utils_Tuple2(model, _List_Nil);
					}
				case 10:
					var _v24 = model.a;
					switch (_v24.$) {
						case 1:
							var l = _v24.a;
							var _v25 = l.av;
							if (!_v25.$) {
								return A2($author$project$Machine$tapped, l, model);
							} else {
								return A2($author$project$Machine$finish, l, model);
							}
						case 0:
							return $author$project$Machine$submitTyped(model);
						case 3:
							var f = _v24.a;
							return f.ba ? _Utils_Tuple2(
								_Utils_update(
									model,
									{
										a: $author$project$Machine$Fixing(
											_Utils_update(
												f,
												{ba: false}))
									}),
								_List_Nil) : A2($author$project$Machine$sendWords, f.Y, model);
						default:
							return _Utils_Tuple2(model, _List_Nil);
					}
				case 11:
					var _v26 = model.a;
					if (_v26.$ === 1) {
						var l = _v26.a;
						if ($author$project$Machine$wordsOf(l.c) === '') {
							return _Utils_Tuple2(model, _List_Nil);
						} else {
							var _v27 = $author$project$Machine$fresh(model);
							var phrase = _v27.a;
							var m = _v27.b;
							return _Utils_Tuple2(
								_Utils_update(
									m,
									{
										a: $author$project$Machine$Fixing(
											{
												Y: $author$project$Machine$wordsOf(l.c),
												c: l.c,
												aT: true,
												ba: !_Utils_eq(l.av, $author$project$Machine$Tapped),
												_: true,
												at: phrase,
												ay: $author$project$Machine$joinHeard(l.c.m)
											})
									}),
								_List_fromArray(
									[
										$author$project$Machine$Host($author$project$Protocol$EditFocus),
										$author$project$Machine$Host(
										$author$project$Protocol$Haptic(0))
									]));
						}
					} else {
						return _Utils_Tuple2(model, _List_Nil);
					}
				case 12:
					var _v28 = model.e;
					if (_v28.$ === 1) {
						var d = _v28.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									an: $author$project$Machine$Watching(
										{d: true, cc: d, aH: d.aH, F: 'Connecting…', cR: $elm$core$Maybe$Nothing, a$: d.a$}),
									g: $author$project$Machine$Closed
								}),
							_List_fromArray(
								[
									$author$project$Machine$AskScreen(d)
								]));
					} else {
						return _Utils_Tuple2(model, _List_Nil);
					}
				case 13:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{an: $author$project$Machine$NoSession}),
						_List_Nil);
				case 14:
					var _v29 = model.an;
					if (_v29.$ === 1) {
						var w = _v29.a;
						return w.d ? _Utils_Tuple2(model, _List_Nil) : _Utils_Tuple2(
							_Utils_update(
								model,
								{
									an: $author$project$Machine$Watching(
										_Utils_update(
											w,
											{d: true}))
								}),
							_List_fromArray(
								[
									$author$project$Machine$AskScreen(w.cc)
								]));
					} else {
						return _Utils_Tuple2(model, _List_Nil);
					}
				case 15:
					var t = msg.a;
					var result = msg.b;
					var _v30 = model.an;
					if (_v30.$ === 1) {
						var w = _v30.a;
						return (!_Utils_eq(w.a$, t)) ? _Utils_Tuple2(model, _List_Nil) : _Utils_Tuple2(
							_Utils_update(
								model,
								{
									an: $author$project$Machine$Watching(
										function () {
											if (!result.$) {
												var s = result.a;
												return _Utils_update(
													w,
													{
														d: false,
														F: $author$project$Machine$sessionNote(s.bX),
														cR: $elm$core$Maybe$Just(s)
													});
											} else {
												if ((result.a.$ === 3) && (result.a.a === 404)) {
													return _Utils_update(
														w,
														{d: false, F: 'No messages yet'});
												} else {
													return _Utils_update(
														w,
														{d: false, F: 'Can\'t reach it, trying again'});
												}
											}
										}())
								}),
							_List_Nil);
					} else {
						return _Utils_Tuple2(model, _List_Nil);
					}
				case 16:
					var _v32 = model.a;
					if (_v32.$ === 3) {
						var f = _v32.a;
						if (f._) {
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{
										a: $author$project$Machine$Fixing(
											_Utils_update(
												f,
												{_: false}))
									}),
								_List_fromArray(
									[
										$author$project$Machine$Host($author$project$Protocol$SpeechStop),
										$author$project$Machine$Host(
										$author$project$Protocol$Haptic(0))
									]));
						} else {
							var _v33 = $author$project$Machine$fresh(model);
							var phrase = _v33.a;
							var m = _v33.b;
							return _Utils_Tuple2(
								_Utils_update(
									m,
									{
										n: $elm$core$Maybe$Nothing,
										a: $author$project$Machine$Fixing(
											_Utils_update(
												f,
												{
													c: {
														aD: $author$project$Machine$wordsOf(f.c),
														m: _List_Nil
													},
													aT: true,
													_: true,
													at: phrase,
													ay: ''
												}))
									}),
								_List_fromArray(
									[
										$author$project$Machine$Host($author$project$Protocol$SpeechStart),
										$author$project$Machine$Host($author$project$Protocol$EditFocus),
										$author$project$Machine$Host(
										$author$project$Protocol$Haptic(0))
									]));
						}
					} else {
						return _Utils_Tuple2(model, _List_Nil);
					}
				case 17:
					var draft = msg.a;
					var _v34 = model.a;
					if (_v34.$ === 3) {
						var f = _v34.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									a: $author$project$Machine$Fixing(
										_Utils_update(
											f,
											{Y: draft}))
								}),
							_List_Nil);
					} else {
						return _Utils_Tuple2(model, _List_Nil);
					}
				case 18:
					var _v35 = model.a;
					switch (_v35.$) {
						case 1:
							var l = _v35.a;
							return A2($author$project$Machine$finish, l, model);
						case 3:
							var f = _v35.a;
							return A2($author$project$Machine$sendWords, f.Y, model);
						case 5:
							var f = _v35.a;
							return A2($author$project$Machine$sendWords, f.eI, model);
						case 0:
							return $author$project$Machine$submitTyped(model);
						default:
							return _Utils_Tuple2(model, _List_Nil);
					}
				case 19:
					var _v36 = model.a;
					switch (_v36.$) {
						case 4:
							return _Utils_Tuple2(model, _List_Nil);
						case 0:
							return _Utils_Tuple2(model, _List_Nil);
						default:
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{a: $author$project$Machine$Idle}),
								A2(
									$elm$core$List$cons,
									$author$project$Machine$Host(
										$author$project$Protocol$Haptic(2)),
									$author$project$Machine$micOff(model.a)));
					}
				case 20:
					var _v37 = model.a;
					if (_v37.$ === 5) {
						var f = _v37.a;
						if (_Utils_eq(model.w, $author$project$Machine$Online)) {
							return A2($author$project$Machine$sendWords, f.eI, model);
						} else {
							var $temp$msg = $author$project$Machine$TryAgain,
								$temp$model = model;
							msg = $temp$msg;
							model = $temp$model;
							continue step;
						}
					} else {
						return _Utils_Tuple2(model, _List_Nil);
					}
				case 21:
					var _v38 = model.a;
					if (_v38.$ === 5) {
						var f = _v38.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									a: $author$project$Machine$fixing(f.eI)
								}),
							_List_fromArray(
								[
									$author$project$Machine$Host($author$project$Protocol$EditFocus)
								]));
					} else {
						return _Utils_Tuple2(model, _List_Nil);
					}
				case 22:
					var s = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{l: s}),
						_List_Nil);
				case 23:
					return $author$project$Machine$submitTyped(model);
				case 24:
					var _v39 = model.z;
					if (!_v39) {
						var _v40 = $author$project$Machine$hush(model);
						var hushed = _v40.a;
						var fx = _v40.b;
						return A2(
							$author$project$Machine$andAlso,
							fx,
							A3(
								$author$project$Machine$say,
								'Quiet. Replies are just text',
								3000,
								_Utils_update(
									hushed,
									{z: 1})));
					} else {
						return A2(
							$author$project$Machine$andAlso,
							_List_fromArray(
								[
									$author$project$Machine$Host($author$project$Protocol$AudioUnlock)
								]),
							A3(
								$author$project$Machine$say,
								'Replies are read out loud',
								3000,
								_Utils_update(
									model,
									{z: 0})));
					}
				case 25:
					var sheet = msg.a;
					var _v41 = $author$project$Machine$leaveVoiceSheet(model);
					var hushed = _v41.a;
					var fx = _v41.b;
					return _Utils_Tuple2(
						_Utils_update(
							hushed,
							{ae: $author$project$Machine$NotRemoving, g: sheet}),
						_Utils_ap(
							fx,
							function () {
								switch (sheet.$) {
									case 2:
										return _List_fromArray(
											[$author$project$Machine$AskComputers]);
									case 1:
										return A2(
											$author$project$Machine$when,
											!model.d.r,
											_List_fromArray(
												[$author$project$Machine$AskHerd]));
									default:
										return _List_Nil;
								}
							}()));
				case 26:
					var _v43 = $author$project$Machine$leaveVoiceSheet(model);
					var hushed = _v43.a;
					var fx = _v43.b;
					return _Utils_Tuple2(
						_Utils_update(
							hushed,
							{ae: $author$project$Machine$NotRemoving, g: $author$project$Machine$Closed}),
						fx);
				case 27:
					var d = msg.a;
					var closed = _Utils_update(
						model,
						{g: $author$project$Machine$Closed});
					return _Utils_eq(
						$elm$core$Maybe$Just(d.a$),
						A2(
							$elm$core$Maybe$map,
							function ($) {
								return $.a$;
							},
							$author$project$Machine$destOf(model))) ? _Utils_Tuple2(closed, _List_Nil) : A2(
						$author$project$Machine$andAlso,
						_List_fromArray(
							[
								$author$project$Machine$TellPicked(d)
							]),
						A3(
							$author$project$Machine$switchTo,
							{R: !model.z, aV: true},
							d,
							closed));
				case 28:
					var name = msg.a;
					var _v44 = $author$project$Machine$hush(model);
					var hushed = _v44.a;
					var fx = _v44.b;
					return A2(
						$author$project$Machine$andAlso,
						A2(
							$elm$core$List$cons,
							$author$project$Machine$Host($author$project$Protocol$AudioUnlock),
							fx),
						A3(
							$author$project$Machine$read,
							$elm$core$Maybe$Just(name),
							'Howdy, I\'m ' + (name + '. All the tests passed, and nothing needs you.'),
							_Utils_update(
								hushed,
								{
									g: $author$project$Machine$VoiceSheet(
										$elm$core$Maybe$Just(name))
								})));
				case 29:
					var forEveryone = msg.a.dL;
					var _v45 = model.g;
					if ((_v45.$ === 3) && (!_v45.a.$)) {
						var name = _v45.a.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									g: $author$project$Machine$VoiceSheet($elm$core$Maybe$Nothing)
								}),
							_List_fromArray(
								[
									$author$project$Machine$TellVoice(
									{
										bL: forEveryone ? $elm$core$Maybe$Nothing : A2(
											$elm$core$Maybe$map,
											function ($) {
												return $.a$;
											},
											$author$project$Machine$destOf(model)),
										c5: name
									})
								]));
					} else {
						return _Utils_Tuple2(model, _List_Nil);
					}
				case 30:
					var text = msg.a;
					var again = function () {
						var _v47 = model.c5;
						if (_v47.$ === 1) {
							var r = _v47.a;
							return _Utils_eq(r.aI.c2, text);
						} else {
							return false;
						}
					}();
					var _v46 = $author$project$Machine$hush(model);
					var hushed = _v46.a;
					var fx = _v46.b;
					return again ? _Utils_Tuple2(hushed, fx) : A2(
						$author$project$Machine$andAlso,
						A2(
							$elm$core$List$cons,
							$author$project$Machine$Host($author$project$Protocol$AudioUnlock),
							fx),
						A3($author$project$Machine$read, $elm$core$Maybe$Nothing, text, hushed));
				case 31:
					return $author$project$Machine$hush(model);
				case 32:
					var text = msg.a;
					var _v48 = $author$project$Machine$fresh(model);
					var timer = _v48.a;
					var m = _v48.b;
					return _Utils_Tuple2(
						_Utils_update(
							m,
							{
								aO: $elm$core$Maybe$Just(
									{c2: text, p: timer})
							}),
						_List_fromArray(
							[
								$author$project$Machine$Host(
								$author$project$Protocol$Copy(text)),
								$author$project$Machine$Host(
								$author$project$Protocol$Haptic(5)),
								A2($author$project$Machine$Timer, timer, $author$project$Machine$limits.b9)
							]));
				case 34:
					return _Utils_Tuple2(
						model,
						A2(
							$author$project$Machine$when,
							model.a8,
							_List_fromArray(
								[
									$author$project$Machine$Host($author$project$Protocol$DemoLeave)
								])));
				case 35:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								d: A2($author$project$Machine$setHerd, true, model.d),
								bD: true
							}),
						A2(
							$author$project$Machine$when,
							!model.d.r,
							_List_fromArray(
								[$author$project$Machine$AskHerd])));
				case 36:
					var _v49 = $author$project$Machine$stopListening(
						_Utils_update(
							model,
							{ae: $author$project$Machine$NotRemoving, g: $author$project$Machine$Closed}));
					var quieted = _v49.a;
					var quietFx = _v49.b;
					var _v50 = $author$project$Machine$hush(quieted);
					var hushed = _v50.a;
					var hushFx = _v50.b;
					return model.aj ? _Utils_Tuple2(
						hushed,
						_Utils_ap(
							quietFx,
							_Utils_ap(
								hushFx,
								_List_fromArray(
									[
										$author$project$Machine$Host($author$project$Protocol$Scan)
									])))) : _Utils_Tuple2(model, _List_Nil);
				case 37:
					return _Utils_Tuple2(
						model,
						_List_fromArray(
							[
								$author$project$Machine$Host($author$project$Protocol$TailscaleOpen)
							]));
				case 38:
					var what = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{ae: what}),
						_List_Nil);
				case 39:
					var _v51 = model.ae;
					switch (_v51.$) {
						case 0:
							return _Utils_Tuple2(model, _List_Nil);
						case 1:
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{ae: $author$project$Machine$NotRemoving, g: $author$project$Machine$Closed}),
								_List_fromArray(
									[
										$author$project$Machine$Host(
										$author$project$Protocol$Forget($elm$core$Maybe$Nothing))
									]));
						default:
							var c = _v51.a;
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{
										dw: A2(
											$elm$core$List$filter,
											$elm$core$Basics$neq(c),
											model.dw),
										Z: $author$project$Machine$Staying,
										ae: $author$project$Machine$NotRemoving
									}),
								_List_fromArray(
									[
										$author$project$Machine$Host(
										$author$project$Protocol$Forget(
											$elm$core$Maybe$Just(
												$author$project$Api$linkToString(c.d$))))
									]));
					}
				case 40:
					var picked = msg.a;
					return A2($author$project$Machine$pickFiles, picked, model);
				case 41:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{a9: true}),
						_List_Nil);
				case 42:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{a9: false}),
						_List_Nil);
				case 43:
					var picked = msg.a;
					return A2(
						$author$project$Machine$pickFiles,
						picked,
						_Utils_update(
							model,
							{a9: false}));
				case 44:
					var id = msg.a;
					var left = _Utils_update(
						model,
						{
							i: A2(
								$elm$core$List$filter,
								function (a) {
									return !_Utils_eq(a.aU, id);
								},
								model.i)
						});
					return A2(
						$author$project$Machine$andThenStep,
						$author$project$Machine$sendIfUp,
						_Utils_Tuple2(
							left,
							_List_fromArray(
								[
									$author$project$Machine$Host(
									$author$project$Protocol$UploadStop(id))
								])));
				case 45:
					var id = msg.a;
					var _v52 = A2(
						$elm$core$List$filter,
						function (a) {
							return _Utils_eq(a.aU, id);
						},
						model.i);
					if (_v52.b) {
						var a = _v52.a;
						return _Utils_Tuple2(
							A3(
								$author$project$Machine$setUpload,
								id,
								$author$project$Machine$Uploading(0),
								model),
							_List_fromArray(
								[
									$author$project$Machine$Host(
									$author$project$Protocol$UploadStart(
										{
											K: a.K,
											aU: id,
											a0: A2(
												$author$project$Api$uploadUrl,
												model.ag,
												{bS: a.bS, aH: a.aH})
										}))
								]));
					} else {
						return _Utils_Tuple2(model, _List_Nil);
					}
				case 46:
					var v = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								aB: $author$project$Machine$Viewing(
									{
										dn: v.dn,
										bK: v.bK,
										ai: function () {
											var _v53 = model.e;
											if (_v53.$ === 1) {
												var d = _v53.a;
												return d.aH;
											} else {
												return '';
											}
										}(),
										eI: v.eI
									})
							}),
						_List_fromArray(
							[
								$author$project$Machine$ScrollSlides(v.dn)
							]));
				case 47:
					var at = msg.a;
					var _v54 = model.aB;
					if (_v54.$ === 1) {
						var v = _v54.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									aB: $author$project$Machine$Viewing(
										_Utils_update(
											v,
											{
												dn: A3(
													$elm$core$Basics$clamp,
													0,
													$elm$core$List$length(v.bK) - 1,
													at)
											}))
								}),
							_List_Nil);
					} else {
						return _Utils_Tuple2(model, _List_Nil);
					}
				case 48:
					var at = msg.a;
					var _v55 = model.aB;
					if (_v55.$ === 1) {
						var v = _v55.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									aB: $author$project$Machine$Viewing(
										_Utils_update(
											v,
											{dn: at}))
								}),
							_List_fromArray(
								[
									$author$project$Machine$ScrollSlides(at)
								]));
					} else {
						return _Utils_Tuple2(model, _List_Nil);
					}
				case 49:
					return _Utils_Tuple2(model, _List_Nil);
				case 50:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{aB: $author$project$Machine$NoViewer}),
						_List_Nil);
				case 51:
					var f = msg.a;
					return _Utils_Tuple2(
						model,
						_List_fromArray(
							[
								$author$project$Machine$Host(
								$author$project$Protocol$FileOpen(
									{
										bS: f.ax.bS,
										aH: f.ax.aH,
										a0: A3(
											$author$project$Api$fileUrl,
											model.ag,
											{eA: false},
											f.ax.aU)
									}))
							]));
				case 52:
					var f = msg.a;
					return _Utils_Tuple2(
						model,
						_List_fromArray(
							[
								$author$project$Machine$Host(
								$author$project$Protocol$FileShare(
									{
										K: f.K,
										bS: f.ax.bS,
										aH: f.ax.aH,
										a0: A3(
											$author$project$Api$fileUrl,
											model.ag,
											{eA: false},
											f.ax.aU)
									}))
							]));
				default:
					var computer = msg.a;
					var _v56 = model.Z;
					if (_v56.$ === 1) {
						return _Utils_Tuple2(model, _List_Nil);
					} else {
						var _v57 = $author$project$Machine$fresh(model);
						var id = _v57.a;
						var m = _v57.b;
						return _Utils_Tuple2(
							_Utils_update(
								m,
								{
									Z: A2($author$project$Machine$Checking, computer, id)
								}),
							_List_fromArray(
								[
									$author$project$Machine$Host(
									A2(
										$author$project$Protocol$Probe,
										id,
										$author$project$Machine$iconOf(computer))),
									A2($author$project$Machine$Timer, id, $author$project$Machine$limits.cF)
								]));
					}
			}
		}
	});
var $author$project$Machine$timerFired = F2(
	function (id, model) {
		var noticeDone = function (m) {
			var _v13 = m.n;
			if (!_v13.$) {
				var n = _v13.a;
				return _Utils_eq(n.p, id) ? _Utils_update(
					m,
					{n: $elm$core$Maybe$Nothing}) : m;
			} else {
				return m;
			}
		};
		var micTimer = F2(
			function (l, m) {
				var _v12 = l.aX;
				if (!_v12.$) {
					var open = _v12.a;
					return _Utils_eq(open, id) ? A3($author$project$Machine$keepWords, 'Couldn\'t start listening. Tap to try again.', l.c, m) : _Utils_Tuple2(m, _List_Nil);
				} else {
					return _Utils_Tuple2(m, _List_Nil);
				}
			});
		var copiedDone = function (m) {
			return _Utils_eq(
				A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.p;
					},
					m.aO),
				$elm$core$Maybe$Just(id)) ? _Utils_update(
				m,
				{aO: $elm$core$Maybe$Nothing}) : m;
		};
		var _v0 = function () {
			var _v1 = model.a;
			switch (_v1.$) {
				case 1:
					var l = _v1.a;
					var _v2 = _Utils_Tuple2(l.av, l.aX);
					if (!_v2.a.$) {
						var hold = _v2.a.a;
						return _Utils_eq(hold, id) ? _Utils_Tuple2(
							_Utils_update(
								model,
								{
									a: $author$project$Machine$Listening(
										_Utils_update(
											l,
											{av: $author$project$Machine$Holding}))
								}),
							_List_Nil) : A2(micTimer, l, model);
					} else {
						return A2(micTimer, l, model);
					}
				case 2:
					var f = _v1.a;
					return _Utils_eq(f.p, id) ? A2($author$project$Machine$settle, f.c, model) : _Utils_Tuple2(model, _List_Nil);
				case 4:
					var s = _v1.a;
					return _Utils_eq(s.p, id) ? _Utils_Tuple2(
						_Utils_update(
							model,
							{
								a: $author$project$Machine$Failed(
									{aw: $author$project$Machine$NoAnswerFromComputer, eI: s.eI})
							}),
						_List_fromArray(
							[
								$author$project$Machine$Host(
								$author$project$Protocol$SendClose(s.B)),
								$author$project$Machine$Host(
								$author$project$Protocol$Haptic(4))
							])) : _Utils_Tuple2(model, _List_Nil);
				default:
					return _Utils_Tuple2(model, _List_Nil);
			}
		}();
		var afterTurn = _v0.a;
		var turnFx = _v0.b;
		var _v3 = function () {
			var _v4 = afterTurn.h;
			switch (_v4.$) {
				case 1:
					var f = _v4.a;
					return _Utils_eq(f.p, id) ? A2(
						$author$project$Machine$andAlso,
						_List_fromArray(
							[
								$author$project$Machine$Host(
								$author$project$Protocol$SendClose(f.B))
							]),
						A3(
							$author$project$Machine$say,
							'Still working on it. The answer will show up here.',
							$author$project$Machine$limits.n,
							_Utils_update(
								afterTurn,
								{h: $author$project$Machine$Quiet}))) : _Utils_Tuple2(afterTurn, _List_Nil);
				case 2:
					var t = _v4.a;
					return _Utils_eq(t.p, id) ? _Utils_Tuple2(
						_Utils_update(
							afterTurn,
							{h: $author$project$Machine$Quiet}),
						_List_fromArray(
							[
								$author$project$Machine$Host(
								$author$project$Protocol$SendClose(t.B))
							])) : _Utils_Tuple2(afterTurn, _List_Nil);
				default:
					return _Utils_Tuple2(afterTurn, _List_Nil);
			}
		}();
		var afterExchange = _v3.a;
		var exchangeFx = _v3.b;
		var _v5 = function () {
			var _v6 = afterExchange.c5;
			if (_v6.$ === 1) {
				var r = _v6.a;
				var _v7 = r.by;
				if (!_v7.$) {
					var t = _v7.a;
					return _Utils_eq(t, id) ? A2(
						$author$project$Machine$andAlso,
						_List_fromArray(
							[
								$author$project$Machine$Host($author$project$Protocol$AudioStop)
							]),
						A3(
							$author$project$Machine$nextClipIf,
							r.aI.aU,
							$elm$core$Maybe$Just('Couldn\'t read that out loud.'),
							afterExchange)) : _Utils_Tuple2(afterExchange, _List_Nil);
				} else {
					var t = _v7.a;
					return _Utils_eq(t, id) ? A2(
						$author$project$Machine$andAlso,
						_List_fromArray(
							[
								$author$project$Machine$Host($author$project$Protocol$AudioStop)
							]),
						A3($author$project$Machine$nextClipIf, r.aI.aU, $elm$core$Maybe$Nothing, afterExchange)) : _Utils_Tuple2(afterExchange, _List_Nil);
				}
			} else {
				return _Utils_Tuple2(afterExchange, _List_Nil);
			}
		}();
		var afterVoice = _v5.a;
		var voiceFx = _v5.b;
		var afterGoing = function () {
			var _v11 = afterVoice.Z;
			if (_v11.$ === 1) {
				var computer = _v11.a;
				var probe = _v11.b;
				return _Utils_eq(probe, id) ? _Utils_update(
					afterVoice,
					{
						Z: $author$project$Machine$CouldntReach(computer)
					}) : afterVoice;
			} else {
				return afterVoice;
			}
		}();
		var _v8 = function () {
			var _v9 = afterGoing.g;
			if (_v9.$ === 4) {
				var a = _v9.a;
				var _v10 = _Utils_Tuple2(
					a.U,
					A2($author$project$Machine$promptOf, afterGoing, a.cc));
				if ((!_v10.a.$) && (!_v10.b.$)) {
					var pick = _v10.a.a;
					var p = _v10.b.a;
					return _Utils_eq(pick.p, id) ? A5(
						$author$project$Machine$advance,
						pick.cB,
						pick.dW,
						_Utils_update(
							a,
							{U: $elm$core$Maybe$Nothing}),
						p,
						afterGoing) : _Utils_Tuple2(afterGoing, _List_Nil);
				} else {
					return _Utils_Tuple2(afterGoing, _List_Nil);
				}
			} else {
				return _Utils_Tuple2(afterGoing, _List_Nil);
			}
		}();
		var afterPending = _v8.a;
		var pendingFx = _v8.b;
		return _Utils_Tuple2(
			copiedDone(
				noticeDone(afterPending)),
			_Utils_ap(
				turnFx,
				_Utils_ap(
					exchangeFx,
					_Utils_ap(voiceFx, pendingFx))));
	});
var $author$project$Machine$update = F2(
	function (msg, model) {
		var _v0 = A2($author$project$Machine$step, msg, model);
		var after = _v0.a;
		var effects = _v0.b;
		var _v1 = A3($author$project$Machine$settleWork, msg, model, after);
		var settled = _v1.a;
		var workFx = _v1.b;
		var _v2 = A3($author$project$Machine$pinned, msg, model, settled);
		var kept = _v2.a;
		var pin = _v2.b;
		return _Utils_Tuple2(
			kept,
			_Utils_ap(
				effects,
				_Utils_ap(
					workFx,
					_Utils_ap(
						A2($author$project$Machine$remember, model, kept),
						_Utils_ap(
							pin,
							A3($author$project$Machine$lookAtTailscale, msg, model, kept))))));
	});
var $author$project$Main$update = F2(
	function (msg, model) {
		if (!model.$) {
			var m = model.a;
			var _v1 = A2($author$project$Machine$update, msg, m);
			var next = _v1.a;
			var effects = _v1.b;
			return _Utils_Tuple2(
				$author$project$Main$Running(next),
				A2($author$project$Main$performAll, next, effects));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $elm$html$Html$p = _VirtualDom_node('p');
var $elm$virtual_dom$VirtualDom$text = _VirtualDom_text;
var $elm$html$Html$text = $elm$virtual_dom$VirtualDom$text;
var $author$project$Machine$OpenAnswer = function (a) {
	return {$: 54, a: a};
};
var $elm$virtual_dom$VirtualDom$attribute = F2(
	function (key, value) {
		return A2(
			_VirtualDom_attribute,
			_VirtualDom_noOnOrFormAction(key),
			_VirtualDom_noJavaScriptOrHtmlUri(value));
	});
var $elm$html$Html$Attributes$attribute = $elm$virtual_dom$VirtualDom$attribute;
var $elm$html$Html$b = _VirtualDom_node('b');
var $elm$html$Html$button = _VirtualDom_node('button');
var $elm$html$Html$Attributes$stringProperty = F2(
	function (key, string) {
		return A2(
			_VirtualDom_property,
			key,
			$elm$json$Json$Encode$string(string));
	});
var $elm$html$Html$Attributes$class = $elm$html$Html$Attributes$stringProperty('className');
var $elm$html$Html$div = _VirtualDom_node('div');
var $author$project$Machine$elsewhere = function (model) {
	var here = A2(
		$elm$core$Maybe$map,
		function ($) {
			return $.a$;
		},
		$author$project$Machine$destOf(model));
	return $elm$core$List$head(
		A2(
			$elm$core$List$filterMap,
			function (a) {
				return A2(
					$elm$core$Maybe$map,
					$elm$core$Tuple$pair(a.cc),
					A2($author$project$Machine$promptOf, model, a.cc));
			},
			A2(
				$elm$core$List$sortBy,
				function ($) {
					return $.eu;
				},
				A2(
					$elm$core$List$filter,
					function (a) {
						return (a.bX === 1) && (!_Utils_eq(
							$elm$core$Maybe$Just(a.cc.a$),
							here));
					},
					A2(
						$elm$core$Maybe$withDefault,
						_List_Nil,
						A2(
							$elm$core$Maybe$map,
							function ($) {
								return $.di;
							},
							model.r))))));
};
var $elm$html$Html$i = _VirtualDom_node('i');
var $elm$virtual_dom$VirtualDom$Normal = function (a) {
	return {$: 0, a: a};
};
var $elm$virtual_dom$VirtualDom$on = _VirtualDom_on;
var $elm$html$Html$Events$on = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$Normal(decoder));
	});
var $elm$html$Html$Events$onClick = function (msg) {
	return A2(
		$elm$html$Html$Events$on,
		'click',
		$elm$json$Json$Decode$succeed(msg));
};
var $elm$html$Html$span = _VirtualDom_node('span');
var $author$project$View$banner = function (model) {
	var _v0 = $author$project$Machine$elsewhere(model);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var d = _v1.a;
		var p = _v1.b;
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('banner'),
					A2($elm$html$Html$Attributes$attribute, 'role', 'status')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$i,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dot blocked')
						]),
					_List_Nil),
					A2(
					$elm$html$Html$span,
					_List_Nil,
					_List_fromArray(
						[
							A2(
							$elm$html$Html$b,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(d.aH)
								])),
							$elm$html$Html$text(' needs you · ' + p.c0)
						])),
					A2(
					$elm$html$Html$button,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('go'),
							$elm$html$Html$Events$onClick(
							$author$project$Machine$OpenAnswer(d))
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Answer')
						]))
				]));
	} else {
		return $elm$html$Html$text('');
	}
};
var $author$project$Machine$NeverMind = {$: 19};
var $author$project$Machine$PickFiles = function (a) {
	return {$: 40, a: a};
};
var $author$project$Machine$SubmitTyped = {$: 23};
var $author$project$Machine$ToggleMic = {$: 16};
var $author$project$Machine$Typed = function (a) {
	return {$: 22, a: a};
};
var $elm$html$Html$Attributes$accept = $elm$html$Html$Attributes$stringProperty('accept');
var $elm$virtual_dom$VirtualDom$node = function (tag) {
	return _VirtualDom_node(
		_VirtualDom_noScript(tag));
};
var $elm$html$Html$node = $elm$virtual_dom$VirtualDom$node;
var $author$project$View$icon = function (name) {
	return A3(
		$elm$html$Html$node,
		'yl-icon',
		_List_fromArray(
			[
				A2($elm$html$Html$Attributes$attribute, 'name', name),
				A2($elm$html$Html$Attributes$attribute, 'aria-hidden', 'true')
			]),
		_List_Nil);
};
var $elm$html$Html$Attributes$id = $elm$html$Html$Attributes$stringProperty('id');
var $elm$html$Html$input = _VirtualDom_node('input');
var $elm$html$Html$label = _VirtualDom_node('label');
var $elm$html$Html$Attributes$boolProperty = F2(
	function (key, bool) {
		return A2(
			_VirtualDom_property,
			key,
			$elm$json$Json$Encode$bool(bool));
	});
var $elm$html$Html$Attributes$multiple = $elm$html$Html$Attributes$boolProperty('multiple');
var $author$project$Machine$Picked = F4(
	function (name, size, mime, file) {
		return {K: file, bS: mime, aH: name, cW: size};
	});
var $author$project$View$pickedFiles = function () {
	var one = A5(
		$elm$json$Json$Decode$map4,
		$author$project$Machine$Picked,
		A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'size', $elm$json$Json$Decode$int),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2($elm$json$Json$Decode$field, 'type', $elm$json$Json$Decode$string),
					$elm$json$Json$Decode$succeed('')
				])),
		$elm$json$Json$Decode$value);
	return A2(
		$elm$json$Json$Decode$andThen,
		function (n) {
			return A3(
				$elm$core$List$foldr,
				$elm$json$Json$Decode$map2($elm$core$List$cons),
				$elm$json$Json$Decode$succeed(_List_Nil),
				A2(
					$elm$core$List$map,
					function (i) {
						return A2(
							$elm$json$Json$Decode$field,
							$elm$core$String$fromInt(i),
							one);
					},
					A2($elm$core$List$range, 0, n - 1)));
		},
		A2($elm$json$Json$Decode$field, 'length', $elm$json$Json$Decode$int));
}();
var $elm$html$Html$Attributes$type_ = $elm$html$Html$Attributes$stringProperty('type');
var $author$project$View$addButton = A2(
	$elm$html$Html$label,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$id('add'),
			A2($elm$html$Html$Attributes$attribute, 'role', 'button'),
			A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Add photos or files')
		]),
	_List_fromArray(
		[
			$author$project$View$icon('plus'),
			A2(
			$elm$html$Html$input,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$id('pick'),
					$elm$html$Html$Attributes$type_('file'),
					$elm$html$Html$Attributes$multiple(true),
					$elm$html$Html$Attributes$accept('*/*'),
					A2(
					$elm$html$Html$Events$on,
					'change',
					A2(
						$elm$json$Json$Decode$map,
						$author$project$Machine$PickFiles,
						A2(
							$elm$json$Json$Decode$at,
							_List_fromArray(
								['target', 'files']),
							$author$project$View$pickedFiles)))
				]),
			_List_Nil)
		]));
var $author$project$View$boxFiles = function (model) {
	var _v0 = model.a;
	if (_v0.$ === 4) {
		var s = _v0.a;
		return A2(
			$elm$core$List$filter,
			function (a) {
				var _v1 = a.aM;
				if (_v1.$ === 1) {
					var ref = _v1.a;
					return !A2(
						$elm$core$List$any,
						function (f) {
							return _Utils_eq(f.aU, ref.aU);
						},
						s.bK);
				} else {
					return true;
				}
			},
			model.i);
	} else {
		return model.i;
	}
};
var $elm$core$Tuple$second = function (_v0) {
	var y = _v0.b;
	return y;
};
var $elm$html$Html$Attributes$classList = function (classes) {
	return $elm$html$Html$Attributes$class(
		A2(
			$elm$core$String$join,
			' ',
			A2(
				$elm$core$List$map,
				$elm$core$Tuple$first,
				A2($elm$core$List$filter, $elm$core$Tuple$second, classes))));
};
var $elm$json$Json$Decode$fail = _Json_fail;
var $author$project$View$filesIn = function (from) {
	return A2(
		$elm$json$Json$Decode$andThen,
		function (picked) {
			return $elm$core$List$isEmpty(picked) ? $elm$json$Json$Decode$fail('no files') : $elm$json$Json$Decode$succeed(picked);
		},
		A2(
			$elm$json$Json$Decode$at,
			_List_fromArray(
				[from, 'files']),
			$author$project$View$pickedFiles));
};
var $elm$html$Html$footer = _VirtualDom_node('footer');
var $elm$html$Html$form = _VirtualDom_node('form');
var $elm$html$Html$Events$alwaysStop = function (x) {
	return _Utils_Tuple2(x, true);
};
var $elm$virtual_dom$VirtualDom$MayStopPropagation = function (a) {
	return {$: 1, a: a};
};
var $elm$html$Html$Events$stopPropagationOn = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$MayStopPropagation(decoder));
	});
var $elm$html$Html$Events$targetValue = A2(
	$elm$json$Json$Decode$at,
	_List_fromArray(
		['target', 'value']),
	$elm$json$Json$Decode$string);
var $elm$html$Html$Events$onInput = function (tagger) {
	return A2(
		$elm$html$Html$Events$stopPropagationOn,
		'input',
		A2(
			$elm$json$Json$Decode$map,
			$elm$html$Html$Events$alwaysStop,
			A2($elm$json$Json$Decode$map, tagger, $elm$html$Html$Events$targetValue)));
};
var $elm$html$Html$Events$alwaysPreventDefault = function (msg) {
	return _Utils_Tuple2(msg, true);
};
var $elm$virtual_dom$VirtualDom$MayPreventDefault = function (a) {
	return {$: 2, a: a};
};
var $elm$html$Html$Events$preventDefaultOn = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$MayPreventDefault(decoder));
	});
var $elm$html$Html$Events$onSubmit = function (msg) {
	return A2(
		$elm$html$Html$Events$preventDefaultOn,
		'submit',
		A2(
			$elm$json$Json$Decode$map,
			$elm$html$Html$Events$alwaysPreventDefault,
			$elm$json$Json$Decode$succeed(msg)));
};
var $elm$html$Html$Attributes$placeholder = $elm$html$Html$Attributes$stringProperty('placeholder');
var $elm$html$Html$Attributes$rows = function (n) {
	return A2(
		_VirtualDom_attribute,
		'rows',
		$elm$core$String$fromInt(n));
};
var $author$project$View$stateClass = function (state) {
	switch (state) {
		case 'listening':
			return 'listen';
		case 'sending':
			return 'sent';
		case 'working':
			return 'work';
		case 'speaking':
			return 'talk';
		default:
			return 'idle';
	}
};
var $author$project$View$talkingNow = function (model) {
	var _v0 = model.a;
	switch (_v0.$) {
		case 1:
			return true;
		case 2:
			return true;
		case 3:
			var f = _v0.a;
			return f._;
		default:
			return false;
	}
};
var $elm$html$Html$textarea = _VirtualDom_node('textarea');
var $elm$virtual_dom$VirtualDom$keyedNode = function (tag) {
	return _VirtualDom_keyedNode(
		_VirtualDom_noScript(tag));
};
var $elm$html$Html$Keyed$node = $elm$virtual_dom$VirtualDom$keyedNode;
var $author$project$Machine$RemoveFile = function (a) {
	return {$: 44, a: a};
};
var $author$project$Machine$RetryUpload = function (a) {
	return {$: 45, a: a};
};
var $elm$core$String$toUpper = _String_toUpper;
var $author$project$View$badgeOf = function (name) {
	var ext = A2($elm$core$String$contains, '.', name) ? $elm$core$String$toUpper(
		A2(
			$elm$core$Maybe$withDefault,
			'',
			$elm$core$List$head(
				$elm$core$List$reverse(
					A2($elm$core$String$split, '.', name))))) : '';
	var colour = (ext === 'PDF') ? 'pdf' : (A2(
		$elm$core$List$member,
		ext,
		_List_fromArray(
			['CSV', 'XLS', 'XLSX', 'NUMBERS', 'TSV'])) ? 'sheet' : (A2(
		$elm$core$List$member,
		ext,
		_List_fromArray(
			['DOC', 'DOCX', 'PAGES', 'RTF', 'TXT', 'MD'])) ? 'doc' : 'other'));
	return _Utils_Tuple2(
		((ext === '') || ($elm$core$String$length(ext) > 4)) ? 'FILE' : ext,
		colour);
};
var $elm$core$String$fromFloat = _String_fromNumber;
var $author$project$View$isMedia = function (kind) {
	return (!kind) || (kind === 1);
};
var $author$project$View$isUploading = function (upload) {
	if (!upload.$) {
		return true;
	} else {
		return false;
	}
};
var $elm$virtual_dom$VirtualDom$property = F2(
	function (key, value) {
		return A2(
			_VirtualDom_property,
			_VirtualDom_noInnerHtmlOrFormAction(key),
			_VirtualDom_noJavaScriptOrHtmlJson(value));
	});
var $elm$html$Html$Attributes$property = $elm$virtual_dom$VirtualDom$property;
var $elm$html$Html$small = _VirtualDom_node('small');
var $elm$virtual_dom$VirtualDom$style = _VirtualDom_style;
var $elm$html$Html$Attributes$style = $elm$virtual_dom$VirtualDom$style;
var $author$project$View$square = function (a) {
	var state = function () {
		var _v1 = a.aM;
		switch (_v1.$) {
			case 0:
				var part = _v1.a;
				return _List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('up'),
								A2($elm$html$Html$Attributes$attribute, 'role', 'progressbar'),
								A2(
								$elm$html$Html$Attributes$attribute,
								'aria-valuenow',
								$elm$core$String$fromInt(
									$elm$core$Basics$round(part * 100)))
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$i,
								_List_fromArray(
									[
										A2(
										$elm$html$Html$Attributes$style,
										'width',
										$elm$core$String$fromFloat(
											A2($elm$core$Basics$max, 4, part * 100)) + '%')
									]),
								_List_Nil)
							]))
					]);
			case 1:
				return _List_Nil;
			default:
				var why = _v1.a;
				return _List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('failed'),
								$elm$html$Html$Events$onClick(
								$author$project$Machine$RetryUpload(a.aU)),
								A2($elm$html$Html$Attributes$attribute, 'aria-label', why + ' Tap to retry.')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$b,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text('!')
									])),
								$elm$html$Html$text('Tap to retry')
							]))
					]);
		}
	}();
	var look = function () {
		if ($author$project$View$isMedia(a.bq)) {
			return A3(
				$elm$html$Html$node,
				'yl-media',
				_List_fromArray(
					[
						A2(
						$elm$html$Html$Attributes$attribute,
						'kind',
						(a.bq === 1) ? 'video' : 'image'),
						A2($elm$html$Html$Attributes$attribute, 'mode', 'square'),
						A2($elm$html$Html$Attributes$attribute, 'name', a.aH),
						A2($elm$html$Html$Attributes$property, 'file', a.K)
					]),
				_List_Nil);
		} else {
			var _v0 = $author$project$View$badgeOf(a.aH);
			var label = _v0.a;
			var colour = _v0.b;
			return A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('doc')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('badge ' + colour)
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(label)
							])),
						A2(
						$elm$html$Html$small,
						_List_Nil,
						_List_fromArray(
							[
								$elm$html$Html$text(a.aH)
							]))
					]));
		}
	}();
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$classList(
				_List_fromArray(
					[
						_Utils_Tuple2('sq', true),
						_Utils_Tuple2(
						'uploading',
						$author$project$View$isUploading(a.aM))
					]))
			]),
		A2(
			$elm$core$List$cons,
			look,
			_Utils_ap(
				state,
				_List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('x'),
								$elm$html$Html$Events$onClick(
								$author$project$Machine$RemoveFile(a.aU)),
								A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Remove ' + a.aH)
							]),
						_List_fromArray(
							[
								$author$project$View$icon('x')
							]))
					]))));
};
var $author$project$View$tray = function (model) {
	var _v0 = $author$project$View$boxFiles(model);
	if (!_v0.b) {
		return $elm$html$Html$text('');
	} else {
		var files = _v0;
		return A3(
			$elm$html$Html$Keyed$node,
			'div',
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('tray')
				]),
			A2(
				$elm$core$List$map,
				function (a) {
					return _Utils_Tuple2(
						$elm$core$String$fromInt(a.aU),
						$author$project$View$square(a));
				},
				files));
	}
};
var $elm$html$Html$Attributes$value = $elm$html$Html$Attributes$stringProperty('value');
var $author$project$View$bottom = function (model) {
	var taken = function () {
		var _v2 = model.a;
		if (_v2.$ === 3) {
			return true;
		} else {
			return $author$project$View$talkingNow(model);
		}
	}();
	var placeholder = function () {
		var _v1 = model.e;
		if (_v1.$ === 1) {
			var d = _v1.a;
			return 'Message ' + d.aH;
		} else {
			return 'Message';
		}
	}();
	var noDefault = function (msg) {
		return $elm$json$Json$Decode$succeed(
			_Utils_Tuple2(msg, true));
	};
	var l = $author$project$Machine$lasso(model);
	return A2(
		$elm$html$Html$footer,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$classList(
				_List_fromArray(
					[
						_Utils_Tuple2('taken', taken)
					]))
			]),
		_List_fromArray(
			[
				$author$project$View$addButton,
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$id('box'),
						$elm$html$Html$Attributes$classList(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'files',
								!$elm$core$List$isEmpty(
									$author$project$View$boxFiles(model)))
							]))
					]),
				_List_fromArray(
					[
						$author$project$View$tray(model),
						A2(
						$elm$html$Html$form,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$id('type'),
								$elm$html$Html$Events$onSubmit($author$project$Machine$SubmitTyped)
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$textarea,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$id('t'),
										$elm$html$Html$Attributes$value(model.l),
										$elm$html$Html$Events$onInput($author$project$Machine$Typed),
										A2(
										$elm$html$Html$Events$preventDefaultOn,
										'paste',
										A2(
											$elm$json$Json$Decode$map,
											function (p) {
												return _Utils_Tuple2(
													$author$project$Machine$PickFiles(p),
													true);
											},
											$author$project$View$filesIn('clipboardData'))),
										$elm$html$Html$Attributes$rows(1),
										A2($elm$html$Html$Attributes$attribute, 'enterkeyhint', 'send'),
										A2($elm$html$Html$Attributes$attribute, 'autocomplete', 'off'),
										$elm$html$Html$Attributes$placeholder(placeholder),
										A2($elm$html$Html$Attributes$attribute, 'data-ph', placeholder)
									]),
								_List_Nil)
							]))
					])),
				A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$id('drop'),
						$elm$html$Html$Events$onClick($author$project$Machine$NeverMind)
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Never mind')
					])),
				function () {
				var _v0 = model.a;
				if (_v0.$ === 3) {
					var f = _v0.a;
					return A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$id('mic'),
								$elm$html$Html$Attributes$classList(
								_List_fromArray(
									[
										_Utils_Tuple2('on', f._)
									])),
								A2(
								$elm$html$Html$Events$preventDefaultOn,
								'pointerdown',
								noDefault($author$project$Machine$ToggleMic)),
								A2(
								$elm$html$Html$Attributes$attribute,
								'aria-label',
								f._ ? 'Pause listening' : 'Keep talking')
							]),
						_List_fromArray(
							[
								$author$project$View$icon('mic')
							]));
				} else {
					return $elm$html$Html$text('');
				}
			}(),
				A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$id('orb'),
						$elm$html$Html$Attributes$class(
						'lasso ' + $author$project$View$stateClass(l.G)),
						A2(
						$elm$html$Html$Attributes$attribute,
						'aria-label',
						l.es ? 'Send' : 'Talk'),
						A2(
						$elm$html$Html$Events$preventDefaultOn,
						'pointerdown',
						noDefault($author$project$Machine$PressDown)),
						A2(
						$elm$html$Html$Events$preventDefaultOn,
						'pointerup',
						noDefault($author$project$Machine$PressUp)),
						A2(
						$elm$html$Html$Events$preventDefaultOn,
						'pointercancel',
						noDefault($author$project$Machine$PressUp))
					]),
				_List_fromArray(
					[
						$author$project$View$icon(
						l.es ? 'arrow' : 'lasso')
					]))
			]));
};
var $author$project$Machine$LeaveDemo = {$: 34};
var $author$project$View$demoBar = function (model) {
	return model.a8 ? A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('demo')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('tag')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Demo')
					])),
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('what')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Made-up agents, on this iPhone only')
					])),
				A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('leave'),
						$elm$html$Html$Events$onClick($author$project$Machine$LeaveDemo)
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Leave demo')
					]))
			])) : $elm$html$Html$text('');
};
var $author$project$Machine$DragIn = {$: 41};
var $author$project$Machine$DropFiles = function (a) {
	return {$: 43, a: a};
};
var $elm$core$Basics$always = F2(
	function (a, _v0) {
		return a;
	});
var $author$project$View$carriesFiles = A2(
	$elm$json$Json$Decode$andThen,
	function (types) {
		return A2($elm$core$List$member, 'Files', types) ? $elm$json$Json$Decode$succeed(0) : $elm$json$Json$Decode$fail('no files');
	},
	A2(
		$elm$json$Json$Decode$at,
		_List_fromArray(
			['dataTransfer', 'types']),
		$elm$json$Json$Decode$list($elm$json$Json$Decode$string)));
var $author$project$View$dropTarget = _List_fromArray(
	[
		A2(
		$elm$html$Html$Events$preventDefaultOn,
		'dragenter',
		A2(
			$elm$json$Json$Decode$map,
			$elm$core$Basics$always(
				_Utils_Tuple2($author$project$Machine$DragIn, true)),
			$author$project$View$carriesFiles)),
		A2(
		$elm$html$Html$Events$preventDefaultOn,
		'dragover',
		A2(
			$elm$json$Json$Decode$map,
			$elm$core$Basics$always(
				_Utils_Tuple2($author$project$Machine$DragIn, true)),
			$author$project$View$carriesFiles)),
		A2(
		$elm$html$Html$Events$preventDefaultOn,
		'drop',
		A2(
			$elm$json$Json$Decode$map,
			function (p) {
				return _Utils_Tuple2(
					$author$project$Machine$DropFiles(p),
					true);
			},
			A2(
				$elm$json$Json$Decode$andThen,
				function (_v0) {
					return A2(
						$elm$json$Json$Decode$at,
						_List_fromArray(
							['dataTransfer', 'files']),
						$author$project$View$pickedFiles);
				},
				$author$project$View$carriesFiles)))
	]);
var $author$project$Machine$DragOut = {$: 42};
var $author$project$View$dropZone = function (model) {
	return model.a9 ? A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$id('dropzone'),
				A2(
				$elm$html$Html$Events$on,
				'dragleave',
				$elm$json$Json$Decode$succeed($author$project$Machine$DragOut)),
				$elm$html$Html$Events$onClick($author$project$Machine$DragOut)
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_Nil,
				_List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('plus')
							]),
						_List_fromArray(
							[
								$author$project$View$icon('plus')
							])),
						A2(
						$elm$html$Html$span,
						_List_Nil,
						_List_fromArray(
							[
								$elm$html$Html$text('Drop to add to your message')
							]))
					]))
			])) : $elm$html$Html$text('');
};
var $author$project$Machine$Dots = {$: 1};
var $author$project$Machine$HearAgain = function (a) {
	return {$: 30, a: a};
};
var $author$project$Machine$CopyText = function (a) {
	return {$: 32, a: a};
};
var $author$project$View$copyButton = F2(
	function (model, words) {
		return _Utils_eq(
			A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.c2;
				},
				model.aO),
			$elm$core$Maybe$Just(words)) ? A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('copy ok'),
					$elm$html$Html$Events$onClick(
					$author$project$Machine$CopyText(words)),
					A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Copied')
				]),
			_List_fromArray(
				[
					$author$project$View$icon('check')
				])) : A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('copy'),
					$elm$html$Html$Events$onClick(
					$author$project$Machine$CopyText(words)),
					A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Copy')
				]),
			_List_fromArray(
				[
					$author$project$View$icon('copy')
				]));
	});
var $author$project$Machine$askingFor = function (model) {
	return A2(
		$elm$core$Maybe$andThen,
		$author$project$Machine$promptOf(model),
		$author$project$Machine$destOf(model));
};
var $author$project$View$empty = F2(
	function (model, items) {
		return (_Utils_eq(items, _List_Nil) && (_Utils_eq(model.a, $author$project$Machine$Idle) && (_Utils_eq(model.w, $author$project$Machine$Online) && _Utils_eq(
			$author$project$Machine$askingFor(model),
			$elm$core$Maybe$Nothing)))) ? _List_fromArray(
			[
				_Utils_Tuple2(
				'empty',
				A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('quiet')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							function () {
								var _v0 = model.e;
								if (_v0.$ === 1) {
									var d = _v0.a;
									return 'Say hi to ' + (d.aH + '.');
								} else {
									return 'No agents running. Start one in Rex or Herdr on your computer.';
								}
							}())
						])))
			]) : _List_Nil;
	});
var $elm$html$Html$a = _VirtualDom_node('a');
var $elm$html$Html$Attributes$href = function (url) {
	return A2(
		$elm$html$Html$Attributes$stringProperty,
		'href',
		_VirtualDom_noJavaScriptUri(url));
};
var $elm$html$Html$Attributes$rel = _VirtualDom_attribute('rel');
var $elm$core$String$endsWith = _String_endsWith;
var $author$project$Links$ends = function (c) {
	return A2(
		$elm$core$List$member,
		c,
		_List_fromArray(
			[' ', '\n', '\t', '\u000D', '\u00A0', '\u2028', '\u2029', '\u3000', '<', '>', '\"']));
};
var $author$project$Links$hasHost = function (rest) {
	var _v0 = $elm$core$String$uncons(rest);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var c = _v1.a;
		return !($author$project$Links$ends(c) || A2(
			$elm$core$List$member,
			c,
			_List_fromArray(
				['/', '?', '#', '`'])));
	} else {
		return false;
	}
};
var $author$project$Links$dropStart = F2(
	function (s, text) {
		return A2($elm$core$String$startsWith, s, text) ? A2(
			$elm$core$String$dropLeft,
			$elm$core$String$length(s),
			text) : text;
	});
var $elm$core$String$trimLeft = _String_trimLeft;
var $author$project$Links$closing = function (after) {
	var a = $elm$core$String$trimLeft(
		A2(
			$elm$core$String$left,
			300,
			A2($author$project$Links$dropStart, '>', after)));
	var b = function () {
		if (A2($elm$core$String$startsWith, '\"', a)) {
			var _v0 = A2($elm$core$String$indexes, '\"', a);
			if (_v0.b && _v0.b.b) {
				var _v1 = _v0.b;
				var end = _v1.a;
				return $elm$core$String$trimLeft(
					A2($elm$core$String$dropLeft, end + 1, a));
			} else {
				return a;
			}
		} else {
			return a;
		}
	}();
	var read = $elm$core$String$length(
		A2(
			$elm$core$String$left,
			300,
			A2($author$project$Links$dropStart, '>', after))) - $elm$core$String$length(b);
	return A2($elm$core$String$startsWith, ')', b) ? $elm$core$Maybe$Just(
		((read + 1) + $elm$core$String$length(after)) - $elm$core$String$length(
			A2($author$project$Links$dropStart, '>', after))) : $elm$core$Maybe$Nothing;
};
var $elm$core$String$dropRight = F2(
	function (n, string) {
		return (n < 1) ? string : A3($elm$core$String$slice, 0, -n, string);
	});
var $author$project$Links$dropEnd = F2(
	function (s, text) {
		return A2($elm$core$String$endsWith, s, text) ? A2(
			$elm$core$String$dropRight,
			$elm$core$String$length(s),
			text) : text;
	});
var $author$project$Links$pairedLength = F4(
	function (rest, n, good, inPair) {
		pairedLength:
		while (true) {
			var _v0 = $elm$core$String$uncons(rest);
			if (!_v0.$) {
				var _v1 = _v0.a;
				var c = _v1.a;
				var more = _v1.b;
				var next = n + $elm$core$String$length(
					$elm$core$String$fromChar(c));
				if ($author$project$Links$ends(c) || (((c === '(') && inPair) || ((c === ')') && (!inPair)))) {
					return good;
				} else {
					if (c === '(') {
						var $temp$rest = more,
							$temp$n = next,
							$temp$good = good,
							$temp$inPair = true;
						rest = $temp$rest;
						n = $temp$n;
						good = $temp$good;
						inPair = $temp$inPair;
						continue pairedLength;
					} else {
						if ((c === ')') || (!inPair)) {
							var $temp$rest = more,
								$temp$n = next,
								$temp$good = next,
								$temp$inPair = false;
							rest = $temp$rest;
							n = $temp$n;
							good = $temp$good;
							inPair = $temp$inPair;
							continue pairedLength;
						} else {
							var $temp$rest = more,
								$temp$n = next,
								$temp$good = good,
								$temp$inPair = true;
							rest = $temp$rest;
							n = $temp$n;
							good = $temp$good;
							inPair = $temp$inPair;
							continue pairedLength;
						}
					}
				}
			} else {
				return good;
			}
		}
	});
var $author$project$Links$named = F5(
	function (text, before, start, host, rest) {
		var size = A4($author$project$Links$pairedLength, rest, 0, 0, false);
		var opening = $elm$core$String$trimRight(
			A2($author$project$Links$dropEnd, '<', before));
		var inside = A2($elm$core$String$dropRight, 2, opening);
		var after = A2($elm$core$String$dropLeft, host + size, text);
		if ((!size) || (!A2($elm$core$String$endsWith, '](', opening))) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = _Utils_Tuple2(
				$elm$core$List$head(
					$elm$core$List$reverse(
						A2($elm$core$String$indexes, '[', inside))),
				$author$project$Links$closing(after));
			if ((!_v0.a.$) && (!_v0.b.$)) {
				var open = _v0.a.a;
				var tail = _v0.b.a;
				var label = A2($elm$core$String$dropLeft, open + 1, inside);
				var image = A2(
					$elm$core$String$endsWith,
					'!',
					A2($elm$core$String$left, open, inside)) ? 1 : 0;
				return ((label === '') || (A2($elm$core$String$contains, ']', label) || A2($elm$core$String$contains, '\n', label))) ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(
					{
						aR: (host + size) + tail,
						dW: label,
						az: ((start - $elm$core$String$length(before)) + open) - image,
						a0: A3($elm$core$String$slice, start, host + size, text)
					});
			} else {
				return $elm$core$Maybe$Nothing;
			}
		}
	});
var $author$project$Links$runLength = F2(
	function (rest, n) {
		runLength:
		while (true) {
			var _v0 = $elm$core$String$uncons(rest);
			if (!_v0.$) {
				var _v1 = _v0.a;
				var c = _v1.a;
				var more = _v1.b;
				if ($author$project$Links$ends(c) || (c === '`')) {
					return n;
				} else {
					var $temp$rest = more,
						$temp$n = n + $elm$core$String$length(
						$elm$core$String$fromChar(c));
					rest = $temp$rest;
					n = $temp$n;
					continue runLength;
				}
			} else {
				return n;
			}
		}
	});
var $elm$core$String$right = F2(
	function (n, string) {
		return (n < 1) ? '' : A3(
			$elm$core$String$slice,
			-n,
			$elm$core$String$length(string),
			string);
	});
var $author$project$Links$withoutEnd = function (url) {
	withoutEnd:
	while (true) {
		var last = A2($elm$core$String$right, 1, url);
		var more = function (open) {
			return _Utils_cmp(
				$elm$core$List$length(
					A2($elm$core$String$indexes, last, url)),
				$elm$core$List$length(
					A2($elm$core$String$indexes, open, url))) > 0;
		};
		var drop = function () {
			switch (last) {
				case ')':
					return more('(');
				case ']':
					return more('[');
				case '}':
					return more('{');
				case '':
					return false;
				default:
					return A2($elm$core$String$contains, last, '.,;:!?\'*…’”»。，）');
			}
		}();
		if (drop) {
			var $temp$url = A2($elm$core$String$dropRight, 1, url);
			url = $temp$url;
			continue withoutEnd;
		} else {
			return url;
		}
	}
};
var $author$project$Links$linkAt = F4(
	function (text, from, start, host) {
		var rest = A2($elm$core$String$dropLeft, host, text);
		var run = A2($author$project$Links$runLength, rest, 0);
		var whole = A3($elm$core$String$slice, start, host + run, text);
		var before = A3(
			$elm$core$String$slice,
			A2($elm$core$Basics$max, from, start - 500),
			start,
			text);
		var bare = $author$project$Links$withoutEnd(whole);
		if (!$author$project$Links$hasHost(rest)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A5($author$project$Links$named, text, before, start, host, rest);
			if (!_v0.$) {
				var link = _v0.a;
				return $elm$core$Maybe$Just(link);
			} else {
				return (A2($elm$core$String$endsWith, '<', before) && A2(
					$elm$core$String$startsWith,
					'>',
					A2($elm$core$String$dropLeft, run, rest))) ? $elm$core$Maybe$Just(
					{aR: (host + run) + 1, dW: whole, az: start - 1, a0: whole}) : ((_Utils_cmp(
					$elm$core$String$length(bare),
					host - start) > 0) ? $elm$core$Maybe$Just(
					{
						aR: start + $elm$core$String$length(bare),
						dW: bare,
						az: start,
						a0: bare
					}) : $elm$core$Maybe$Nothing);
			}
		}
	});
var $author$project$Links$schemeStart = F3(
	function (text, from, mark) {
		return A2(
			$elm$core$Maybe$map,
			function (s) {
				return mark - $elm$core$String$length(s);
			},
			$elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (s) {
						return (_Utils_cmp(
							mark - $elm$core$String$length(s),
							from) > -1) && _Utils_eq(
							$elm$core$String$toLower(
								A3(
									$elm$core$String$slice,
									mark - $elm$core$String$length(s),
									mark,
									text)),
							s);
					},
					_List_fromArray(
						['https', 'http']))));
	});
var $author$project$Links$linkFrom = F3(
	function (text, from, mark) {
		return A2(
			$elm$core$Maybe$andThen,
			function (start) {
				return A4($author$project$Links$linkAt, text, from, start, mark + 3);
			},
			A3($author$project$Links$schemeStart, text, from, mark));
	});
var $author$project$Links$Web = function (a) {
	return {$: 1, a: a};
};
var $author$project$Links$web = function (link) {
	return $author$project$Links$Web(
		{dW: link.dW, a0: link.a0});
};
var $author$project$Links$Words = function (a) {
	return {$: 0, a: a};
};
var $author$project$Links$words = F2(
	function (s, done) {
		return (s === '') ? done : A2(
			$elm$core$List$cons,
			$author$project$Links$Words(s),
			done);
	});
var $author$project$Links$go = F4(
	function (text, from, marks, done) {
		go:
		while (true) {
			if (!marks.b) {
				return $elm$core$List$reverse(
					A2(
						$author$project$Links$words,
						A2($elm$core$String$dropLeft, from, text),
						done));
			} else {
				var mark = marks.a;
				var rest = marks.b;
				var at = A3($author$project$Links$linkFrom, text, from, mark);
				var around = A2(
					$elm$core$Maybe$andThen,
					function (next) {
						return _Utils_eq(
							A2(
								$elm$core$Maybe$map,
								A2(
									$elm$core$Basics$composeR,
									function ($) {
										return $.az;
									},
									$elm$core$Basics$lt(next.az)),
								at),
							$elm$core$Maybe$Just(true)) ? $elm$core$Maybe$Just(next) : $elm$core$Maybe$Nothing;
					},
					A2(
						$elm$core$Maybe$andThen,
						A2($author$project$Links$linkFrom, text, from),
						$elm$core$List$head(rest)));
				var _v1 = _Utils_Tuple2(around, at);
				if (_v1.a.$ === 1) {
					if (_v1.b.$ === 1) {
						var _v2 = _v1.a;
						var _v3 = _v1.b;
						var $temp$text = text,
							$temp$from = from,
							$temp$marks = rest,
							$temp$done = done;
						text = $temp$text;
						from = $temp$from;
						marks = $temp$marks;
						done = $temp$done;
						continue go;
					} else {
						var _v4 = _v1.a;
						var link = _v1.b.a;
						var $temp$text = text,
							$temp$from = link.aR,
							$temp$marks = rest,
							$temp$done = A2(
							$elm$core$List$cons,
							$author$project$Links$web(link),
							A2(
								$author$project$Links$words,
								A3($elm$core$String$slice, from, link.az, text),
								done));
						text = $temp$text;
						from = $temp$from;
						marks = $temp$marks;
						done = $temp$done;
						continue go;
					}
				} else {
					var link = _v1.a.a;
					var $temp$text = text,
						$temp$from = link.aR,
						$temp$marks = rest,
						$temp$done = A2(
						$elm$core$List$cons,
						$author$project$Links$web(link),
						A2(
							$author$project$Links$words,
							A3($elm$core$String$slice, from, link.az, text),
							done));
					text = $temp$text;
					from = $temp$from;
					marks = $temp$marks;
					done = $temp$done;
					continue go;
				}
			}
		}
	});
var $author$project$Links$split = function (text) {
	return A4(
		$author$project$Links$go,
		text,
		0,
		A2($elm$core$String$indexes, '://', text),
		_List_Nil);
};
var $elm$html$Html$Attributes$target = $elm$html$Html$Attributes$stringProperty('target');
var $author$project$View$linked = function (words) {
	return A2(
		$elm$core$List$map,
		function (piece) {
			if (!piece.$) {
				var w = piece.a;
				return $elm$html$Html$text(w);
			} else {
				var l = piece.a;
				return A2(
					$elm$html$Html$a,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$href(l.a0),
							$elm$html$Html$Attributes$target('_blank'),
							$elm$html$Html$Attributes$rel('noopener noreferrer'),
							$elm$html$Html$Attributes$classList(
							_List_fromArray(
								[
									_Utils_Tuple2(
									'long',
									_Utils_eq(l.dW, l.a0) && ($elm$core$String$length(l.a0) > 80))
								]))
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(l.dW)
						]));
			}
		},
		$author$project$Links$split(words));
};
var $author$project$Machine$answeredFor = function (model) {
	var _v0 = _Utils_Tuple2(
		$author$project$Machine$destOf(model),
		$author$project$Machine$askingFor(model));
	if ((!_v0.a.$) && (_v0.b.$ === 1)) {
		var d = _v0.a.a;
		var _v1 = _v0.b;
		return A2(
			$elm$core$Dict$get,
			$author$project$Api$terminalToString(d.a$),
			model.W);
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $elm$html$Html$code = _VirtualDom_node('code');
var $author$project$View$withCode = function (p) {
	var _v0 = _Utils_Tuple2(
		p.b8,
		A2($elm$core$String$indexes, p.b8, p.c0));
	if (_v0.a === '') {
		return _List_fromArray(
			[
				$elm$html$Html$text(p.c0)
			]);
	} else {
		if (_v0.b.b) {
			var c = _v0.a;
			var _v1 = _v0.b;
			var at = _v1.a;
			return _List_fromArray(
				[
					$elm$html$Html$text(
					A2($elm$core$String$left, at, p.c0)),
					A2(
					$elm$html$Html$code,
					_List_Nil,
					_List_fromArray(
						[
							$elm$html$Html$text(c)
						])),
					$elm$html$Html$text(
					A2(
						$elm$core$String$dropLeft,
						at + $elm$core$String$length(c),
						p.c0))
				]);
		} else {
			return _List_fromArray(
				[
					$elm$html$Html$text(p.c0)
				]);
		}
	}
};
var $author$project$View$needsYou = function (model) {
	var _v0 = _Utils_Tuple2(
		$author$project$Machine$askingFor(model),
		model.e);
	if ((!_v0.a.$) && (_v0.b.$ === 1)) {
		var p = _v0.a.a;
		var _v1 = _v0.b;
		var d = _v1.a;
		return _List_fromArray(
			[
				_Utils_Tuple2(
				'ask:' + p.aU,
				A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('card'),
							A2($elm$html$Html$Attributes$attribute, 'role', 'group'),
							A2($elm$html$Html$Attributes$attribute, 'aria-label', d.aH + ' needs you')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_Nil,
							_List_fromArray(
								[
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('cap')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$i,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('dot blocked')
												]),
											_List_Nil),
											$elm$html$Html$text('Needs you')
										])),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('q')
										]),
									$author$project$View$withCode(p))
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('ans'),
									$elm$html$Html$Events$onClick(
									$author$project$Machine$OpenAnswer(d))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Answer')
								]))
						])))
			]);
	} else {
		var _v2 = $author$project$Machine$answeredFor(model);
		if (!_v2.$) {
			var a = _v2.a;
			return _List_fromArray(
				[
					_Utils_Tuple2(
					'answered',
					A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('doneB'),
								A2($elm$html$Html$Attributes$attribute, 'role', 'status')
							]),
						_List_fromArray(
							[
								$author$project$View$icon('check'),
								A2(
								$elm$html$Html$span,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text(
										'Answered “' + (a.dW + ('”' + ((a.df === '') ? '' : (' · ' + a.df)))))
									]))
							])))
				]);
		} else {
			return _List_Nil;
		}
	}
};
var $author$project$View$ropeWith = F4(
	function (cls, on, more, children) {
		return A3(
			$elm$html$Html$node,
			'yl-rope',
			A2(
				$elm$core$List$cons,
				$elm$html$Html$Attributes$class(cls),
				_Utils_ap(
					more,
					on ? _List_fromArray(
						[
							A2($elm$html$Html$Attributes$attribute, 'active', '')
						]) : _List_Nil)),
			children);
	});
var $author$project$View$ropeOf = F3(
	function (cls, on, children) {
		return A4($author$project$View$ropeWith, cls, on, _List_Nil, children);
	});
var $author$project$Machine$Item = function (a) {
	return {$: 0, a: a};
};
var $author$project$Machine$takeWhile = F2(
	function (ok, list) {
		if (list.b) {
			var x = list.a;
			var rest = list.b;
			return ok(x) ? A2(
				$elm$core$List$cons,
				x,
				A2($author$project$Machine$takeWhile, ok, rest)) : _List_Nil;
		} else {
			return _List_Nil;
		}
	});
var $author$project$Machine$rows = function (model) {
	var items = A2(
		$elm$core$List$indexedMap,
		$elm$core$Tuple$pair,
		$author$project$Machine$shown(model));
	var reversed = $elm$core$List$reverse(items);
	var at = $elm$core$List$map(
		A2($elm$core$Basics$composeR, $elm$core$Tuple$first, $author$project$Machine$Item));
	var answers = A2(
		$author$project$Machine$takeWhile,
		function (_v1) {
			var i = _v1.b;
			return i.u && ((i.ev === 1) && (!i.F));
		},
		reversed);
	var yours = A2(
		$elm$core$List$take,
		model.a6,
		A2(
			$author$project$Machine$takeWhile,
			function (_v0) {
				var i = _v0.b;
				return (!i.ev) && (!i.F);
			},
			A2(
				$elm$core$List$drop,
				$elm$core$List$length(answers),
				reversed)));
	var base = A2(
		$elm$core$List$take,
		($elm$core$List$length(items) - $elm$core$List$length(answers)) - $elm$core$List$length(yours),
		items);
	return _Utils_ap(
		at(base),
		_Utils_ap(
			at(
				$elm$core$List$reverse(answers)),
			_Utils_ap(
				$author$project$Machine$working(model) ? _List_fromArray(
					[$author$project$Machine$Dots]) : _List_Nil,
				at(
					$elm$core$List$reverse(yours)))));
};
var $author$project$Machine$OpenViewer = function (a) {
	return {$: 46, a: a};
};
var $author$project$Machine$OpenFile = function (a) {
	return {$: 51, a: a};
};
var $author$project$View$sizeText = function (bytes) {
	var one = F2(
		function (digits, x) {
			return (x >= 10) ? $elm$core$String$fromInt(
				$elm$core$Basics$round(x)) : $elm$core$String$fromFloat(
				$elm$core$Basics$round(x * digits) / digits);
		});
	return (bytes < 1000) ? ($elm$core$String$fromInt(bytes) + ' bytes') : ((_Utils_cmp(bytes, 1000 * 1000) < 0) ? (A2(one, 1, bytes / 1000) + ' KB') : ((_Utils_cmp(bytes, (1000 * 1000) * 1000) < 0) ? (A2(one, 10, bytes / 1000000) + ' MB') : (A2(one, 10, bytes / 1000000000) + ' GB')));
};
var $author$project$View$fileCard = function (f) {
	var _v0 = $author$project$View$badgeOf(f.ax.aH);
	var label = _v0.a;
	var colour = _v0.b;
	return A2(
		$elm$html$Html$button,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('card'),
				$elm$html$Html$Events$onClick(
				$author$project$Machine$OpenFile(f)),
				A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Open ' + f.ax.aH)
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('badge ' + colour)
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(label)
					])),
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('about')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$b,
						_List_Nil,
						_List_fromArray(
							[
								$elm$html$Html$text(f.ax.aH)
							])),
						A2(
						$elm$html$Html$small,
						_List_Nil,
						_List_fromArray(
							[
								$elm$html$Html$text(
								$author$project$View$sizeText(f.ax.cW))
							]))
					]))
			]));
};
var $author$project$View$mediaLabel = function (ref) {
	return (ref.bq === 1) ? 'Play video' : 'Open photo';
};
var $author$project$View$mediaOf = F3(
	function (model, mode, f) {
		return A3(
			$elm$html$Html$node,
			'yl-media',
			_Utils_ap(
				_List_fromArray(
					[
						A2(
						$elm$html$Html$Attributes$attribute,
						'kind',
						(f.ax.bq === 1) ? 'video' : 'image'),
						A2($elm$html$Html$Attributes$attribute, 'mode', mode),
						A2(
						$elm$html$Html$Attributes$attribute,
						'thumb',
						A3(
							$author$project$Api$fileUrl,
							model.ag,
							{eA: true},
							f.ax.aU)),
						A2(
						$elm$html$Html$Attributes$attribute,
						'src',
						A3(
							$author$project$Api$fileUrl,
							model.ag,
							{eA: false},
							f.ax.aU)),
						A2($elm$html$Html$Attributes$attribute, 'name', f.ax.aH)
					]),
				_Utils_ap(
					function () {
						var _v0 = f.ax.cS;
						if (!_v0.$) {
							var secs = _v0.a;
							return _List_fromArray(
								[
									A2(
									$elm$html$Html$Attributes$attribute,
									'seconds',
									$elm$core$String$fromFloat(secs))
								]);
						} else {
							return _List_Nil;
						}
					}(),
					function () {
						var _v1 = f.K;
						if (!_v1.$) {
							var file = _v1.a;
							return _List_fromArray(
								[
									A2($elm$html$Html$Attributes$property, 'file', file)
								]);
						} else {
							return _List_Nil;
						}
					}())),
			_List_Nil);
	});
var $author$project$View$sentFiles = F4(
	function (model, old, on, item) {
		var _v0 = A2(
			$elm$core$List$partition,
			function (f) {
				return $author$project$View$isMedia(f.ax.bq);
			},
			item.bK);
		var media = _v0.a;
		var others = _v0.b;
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('sent' + old)
				]),
			_Utils_ap(
				$elm$core$List$isEmpty(media) ? _List_Nil : _List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class(
								'media n' + $elm$core$String$fromInt(
									A2(
										$elm$core$Basics$min,
										3,
										$elm$core$List$length(media))))
							]),
						A2(
							$elm$core$List$indexedMap,
							F2(
								function (i, f) {
									return A2(
										$elm$html$Html$button,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('tile'),
												$elm$html$Html$Events$onClick(
												$author$project$Machine$OpenViewer(
													{dn: i, bK: media, eI: item.c2})),
												A2(
												$elm$html$Html$Attributes$attribute,
												'aria-label',
												$author$project$View$mediaLabel(f.ax) + (' ' + $elm$core$String$fromInt(i + 1)))
											]),
										_List_fromArray(
											[
												A3($author$project$View$mediaOf, model, 'tile', f)
											]));
								}),
							media))
					]),
				_Utils_ap(
					A2($elm$core$List$map, $author$project$View$fileCard, others),
					($elm$core$String$trim(item.c2) === '') ? _List_Nil : _List_fromArray(
						[
							A3(
							$author$project$View$ropeOf,
							'you',
							on,
							$author$project$View$linked(item.c2))
						]))));
	});
var $author$project$Machine$OpenSession = {$: 12};
var $author$project$View$firstNonEmpty = function (xs) {
	return A2(
		$elm$core$Maybe$withDefault,
		'',
		$elm$core$List$head(
			A2(
				$elm$core$List$filter,
				$elm$core$Basics$neq(''),
				xs)));
};
var $author$project$View$isDone = function (work) {
	if (work.$ === 2) {
		return true;
	} else {
		return false;
	}
};
var $author$project$View$isFolding = function (work) {
	if (work.$ === 4) {
		return true;
	} else {
		return false;
	}
};
var $author$project$Machine$workLine = function (model) {
	var _v0 = _Utils_Tuple2(
		$author$project$Machine$destOf(model),
		model.T);
	if ((!_v0.a.$) && (!_v0.b.$)) {
		var d = _v0.a.a;
		var l = _v0.b.a;
		return _Utils_eq(l.a$, d.a$) ? l.d_ : '';
	} else {
		return '';
	}
};
var $author$project$View$workCard = function (model) {
	var _v0 = _Utils_Tuple2(model.I, model.e);
	_v0$0:
	while (true) {
		if (!_v0.b.$) {
			if (!_v0.a.$) {
				break _v0$0;
			} else {
				var _v2 = _v0.b;
				return _List_Nil;
			}
		} else {
			switch (_v0.a.$) {
				case 0:
					break _v0$0;
				case 1:
					var _v3 = _v0.a;
					var _v4 = _v0.b;
					var d = _v4.a;
					return _List_fromArray(
						[
							_Utils_Tuple2(
							'work',
							A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('card work'),
										A2($elm$html$Html$Attributes$attribute, 'role', 'group'),
										A2($elm$html$Html$Attributes$attribute, 'aria-label', d.aH + ' is working. Tap to peek'),
										$elm$html$Html$Events$onClick($author$project$Machine$OpenSession)
									]),
								_List_fromArray(
									[
										A2(
										$elm$html$Html$div,
										_List_Nil,
										_List_fromArray(
											[
												A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('cap')
													]),
												_List_fromArray(
													[
														A2(
														$elm$html$Html$i,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('dot')
															]),
														_List_Nil),
														$elm$html$Html$text('Working')
													])),
												A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('q')
													]),
												_List_fromArray(
													[
														$elm$html$Html$text(
														$author$project$View$firstNonEmpty(
															_List_fromArray(
																[
																	$author$project$Machine$workLine(model),
																	'Working…'
																])))
													]))
											])),
										A2(
										$elm$html$Html$button,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('ans')
											]),
										_List_fromArray(
											[
												$elm$html$Html$text('Peek')
											]))
									])))
						]);
				default:
					var stage = _v0.a;
					var _v5 = _v0.b;
					var d = _v5.a;
					return _List_fromArray(
						[
							_Utils_Tuple2(
							'work',
							A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$classList(
										_List_fromArray(
											[
												_Utils_Tuple2('card work fin', true),
												_Utils_Tuple2(
												'fading',
												(!_Utils_eq(stage, $author$project$Machine$Busy)) && (!$author$project$View$isDone(stage))),
												_Utils_Tuple2(
												'folding',
												$author$project$View$isFolding(stage))
											])),
										A2($elm$html$Html$Attributes$attribute, 'role', 'status'),
										A2($elm$html$Html$Attributes$attribute, 'aria-label', d.aH + ' is done')
									]),
								_List_fromArray(
									[
										A2(
										$elm$html$Html$div,
										_List_Nil,
										_List_fromArray(
											[
												A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('cap')
													]),
												_List_fromArray(
													[
														$author$project$View$icon('check'),
														$elm$html$Html$text('Done')
													])),
												A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('q')
													]),
												_List_fromArray(
													[
														$elm$html$Html$text('Finished in the background')
													]))
											]))
									])))
						]);
			}
		}
	}
	var _v1 = _v0.a;
	return _List_Nil;
};
var $author$project$View$rope = F2(
	function (cls, children) {
		return A3(
			$author$project$View$ropeOf,
			cls,
			A2($elm$core$String$contains, 'mine', cls),
			children);
	});
var $author$project$View$working = _Utils_Tuple2(
	'dots',
	A2(
		$author$project$View$rope,
		'reply wait',
		_List_fromArray(
			[
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dots'),
						A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Working on it')
					]),
				_List_fromArray(
					[
						A2($elm$html$Html$i, _List_Nil, _List_Nil),
						A2($elm$html$Html$i, _List_Nil, _List_Nil),
						A2($elm$html$Html$i, _List_Nil, _List_Nil)
					]))
			])));
var $author$project$Machine$DraftChanged = function (a) {
	return {$: 17, a: a};
};
var $author$project$Machine$EditFailed = {$: 21};
var $author$project$Machine$Retry = {$: 20};
var $author$project$Machine$SendNow = {$: 18};
var $author$project$Machine$TapWords = {$: 11};
var $author$project$Machine$problemText = function (problem) {
	switch (problem.$) {
		case 0:
			return 'No agent to talk to yet. Start one on your computer, then send.';
		case 1:
			return 'Not sent: your computer isn\'t connected yet.';
		case 2:
			return 'Not sent: your computer didn\'t answer.';
		case 3:
			return 'Lost the connection to your computer, so that may not have been sent.';
		case 4:
			return 'Not sent: your computer has a new code.';
		case 6:
			return 'Not sent: a file didn\'t upload. Tap it to try again, or remove it.';
		default:
			var text = problem.a;
			return text;
	}
};
var $author$project$View$wave = A2(
	$elm$html$Html$span,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class('wave'),
			A2($elm$html$Html$Attributes$attribute, 'aria-hidden', 'true')
		]),
	_List_fromArray(
		[
			A2($elm$html$Html$i, _List_Nil, _List_Nil),
			A2($elm$html$Html$i, _List_Nil, _List_Nil),
			A2($elm$html$Html$i, _List_Nil, _List_Nil),
			A2($elm$html$Html$i, _List_Nil, _List_Nil)
		]));
var $author$project$View$yourTurn = function (model) {
	var _v0 = model.a;
	switch (_v0.$) {
		case 1:
			var l = _v0.a;
			return _List_fromArray(
				[
					_Utils_Tuple2(
					'turn',
					A3(
						$elm$html$Html$node,
						'yl-rope',
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('you mine pop'),
								A2($elm$html$Html$Attributes$attribute, 'active', ''),
								A2(
								$elm$html$Html$Events$on,
								'pointerdown',
								$elm$json$Json$Decode$succeed($author$project$Machine$TapWords)),
								A2($elm$html$Html$Attributes$attribute, 'role', 'button'),
								A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Your words. Touch to edit them; it keeps listening')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$span,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text(
										$author$project$Machine$wordsOf(l.c))
									])),
								$author$project$View$wave
							])))
				]);
		case 2:
			var f = _v0.a;
			return _List_fromArray(
				[
					_Utils_Tuple2(
					'turn',
					A2(
						$author$project$View$rope,
						'you mine',
						_List_fromArray(
							[
								A2(
								$elm$html$Html$span,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text(
										$author$project$Machine$wordsOf(f.c))
									])),
								$author$project$View$wave
							])))
				]);
		case 3:
			var f = _v0.a;
			return _List_fromArray(
				[
					_Utils_Tuple2(
					'turn',
					A2(
						$author$project$View$rope,
						'you mine edit' + (f._ ? ' hearing' : ''),
						_List_fromArray(
							[
								A3(
								$elm$html$Html$node,
								'yl-editable',
								_List_fromArray(
									[
										A2($elm$html$Html$Attributes$attribute, 'offer', f.Y),
										A2(
										$elm$html$Html$Events$on,
										'draft',
										A2(
											$elm$json$Json$Decode$map,
											$author$project$Machine$DraftChanged,
											A2(
												$elm$json$Json$Decode$at,
												_List_fromArray(
													['detail']),
												$elm$json$Json$Decode$string))),
										A2(
										$elm$html$Html$Events$on,
										'send',
										$elm$json$Json$Decode$succeed($author$project$Machine$SendNow))
									]),
								_List_Nil)
							])))
				]);
		case 5:
			var f = _v0.a;
			return _Utils_ap(
				($elm$core$String$trim(f.eI) === '') ? _List_Nil : _List_fromArray(
					[
						_Utils_Tuple2(
						'turn',
						A2(
							$author$project$View$rope,
							'you',
							_List_fromArray(
								[
									$elm$html$Html$text(f.eI)
								])))
					]),
				_List_fromArray(
					[
						_Utils_Tuple2(
						'failed',
						A2(
							$elm$html$Html$p,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('err')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									$author$project$Machine$problemText(f.aw)),
									A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('retry'),
											$elm$html$Html$Events$onClick($author$project$Machine$Retry)
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Try again')
										])),
									A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('retry'),
											$elm$html$Html$Events$onClick($author$project$Machine$EditFailed)
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Fix')
										])),
									A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('retry'),
											$elm$html$Html$Events$onClick($author$project$Machine$NeverMind)
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Never mind')
										]))
								])))
					]));
		case 4:
			return _List_Nil;
		default:
			return _List_Nil;
	}
};
var $author$project$View$feed = function (model) {
	var talkingBack = !model.z;
	var speaking = function (item) {
		var _v11 = model.c5;
		if (_v11.$ === 1) {
			var r = _v11.a;
			var _v12 = r.by;
			if (_v12.$ === 1) {
				return (($elm$core$String$trim(r.aI.c2) !== '') && A2(
					$elm$core$String$contains,
					$elm$core$String$trim(r.aI.c2),
					item.c2)) ? _List_fromArray(
					[
						A2($elm$html$Html$Attributes$attribute, 'speaking', '')
					]) : _List_Nil;
			} else {
				return _List_Nil;
			}
		} else {
			return _List_Nil;
		}
	};
	var sending = function () {
		var _v10 = model.a;
		if (_v10.$ === 4) {
			return true;
		} else {
			return false;
		}
	}();
	var items = $author$project$Machine$shown(model);
	var keys = $elm$core$List$reverse(
		A3(
			$elm$core$List$foldl,
			F2(
				function (item, _v9) {
					var seen = _v9.a;
					var out = _v9.b;
					var what = ((!item.ev) ? 'you:' : 'it:') + (item.c2 + (':' + A2(
						$elm$core$String$join,
						',',
						A2(
							$elm$core$List$map,
							A2(
								$elm$core$Basics$composeR,
								function ($) {
									return $.ax;
								},
								function ($) {
									return $.aU;
								}),
							item.bK))));
					var n = $elm$core$List$length(
						A2(
							$elm$core$List$filter,
							$elm$core$Basics$eq(what),
							seen));
					return _Utils_Tuple2(
						A2($elm$core$List$cons, what, seen),
						A2(
							$elm$core$List$cons,
							what + ('#' + $elm$core$String$fromInt(n)),
							out));
				}),
			_Utils_Tuple2(_List_Nil, _List_Nil),
			items).b);
	var lastYou = A2(
		$elm$core$Maybe$withDefault,
		-1,
		$elm$core$List$maximum(
			A2(
				$elm$core$List$map,
				$elm$core$Tuple$first,
				A2(
					$elm$core$List$filter,
					function (_v8) {
						var it = _v8.b;
						return (!it.ev) && (!it.F);
					},
					A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, items)))));
	var following = function () {
		var _v7 = model.h;
		if (_v7.$ === 1) {
			return true;
		} else {
			return false;
		}
	}();
	var count = $elm$core$List$length(items);
	var newly = function (i) {
		return (_Utils_eq(i, count - 1) && ((_Utils_cmp(i, lastYou) > 0) && following)) ? ' new' : '';
	};
	var old = function (i) {
		return (_Utils_cmp(i, count - 2) < 0) ? ' old' : '';
	};
	var typed = function (i) {
		return (_Utils_eq(i, count - 1) && ((_Utils_cmp(i, lastYou) > 0) && (!model.aZ))) ? ' typed' : '';
	};
	var _v0 = function () {
		var _v1 = model.c5;
		if (_v1.$ === 1) {
			var r = _v1.a;
			return _Utils_Tuple2(
				true,
				function () {
					var _v2 = r.by;
					if (_v2.$ === 1) {
						return true;
					} else {
						return false;
					}
				}());
		} else {
			return _Utils_Tuple2(false, false);
		}
	}();
	var reading = _v0.a;
	var playing = _v0.b;
	var active = F2(
		function (i, item) {
			return (!item.ev) ? (_Utils_eq(i, lastYou) && (sending && model.aZ)) : (_Utils_eq(i, count - 1) && ((_Utils_cmp(i, lastYou) > 0) && (talkingBack && ((!playing) && (following || reading)))));
		});
	var bubble = F2(
		function (i, item) {
			return _Utils_Tuple2(
				A2(
					$elm$core$Maybe$withDefault,
					$elm$core$String$fromInt(i),
					$elm$core$List$head(
						A2($elm$core$List$drop, i, keys))),
				item.F ? A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('err')
						]),
					$author$project$View$linked(item.c2)) : (((!item.ev) && (!$elm$core$List$isEmpty(item.bK))) ? A4(
					$author$project$View$sentFiles,
					model,
					old(i),
					A2(active, i, item),
					item) : ((!item.ev) ? A3(
					$author$project$View$ropeOf,
					'you' + old(i),
					A2(active, i, item),
					$author$project$View$linked(item.c2)) : A4(
					$author$project$View$ropeWith,
					'reply' + (old(i) + (newly(i) + typed(i))),
					A2(active, i, item),
					speaking(item),
					_Utils_ap(
						$author$project$View$linked(item.c2),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$button,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('again'),
										$elm$html$Html$Events$onClick(
										$author$project$Machine$HearAgain(item.c2)),
										A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Say this again')
									]),
								_List_fromArray(
									[
										$author$project$View$icon('speaker')
									])),
								A2($author$project$View$copyButton, model, item.c2)
							]))))));
		});
	var draw = $elm$core$List$filterMap(
		function (r) {
			if (!r.$) {
				var i = r.a;
				return A2(
					$elm$core$Maybe$map,
					bubble(i),
					$elm$core$List$head(
						A2($elm$core$List$drop, i, items)));
			} else {
				return $elm$core$Maybe$Just($author$project$View$working);
			}
		});
	var _v3 = function () {
		var _v4 = $elm$core$List$reverse(
			$author$project$Machine$rows(model));
		if (_v4.b && (_v4.a.$ === 1)) {
			var _v5 = _v4.a;
			var rest = _v4.b;
			return _Utils_Tuple2(
				$elm$core$List$reverse(rest),
				_List_fromArray(
					[$author$project$Machine$Dots]));
		} else {
			var all = _v4;
			return _Utils_Tuple2(
				$elm$core$List$reverse(all),
				_List_Nil);
		}
	}();
	var messages = _v3.a;
	var dots = _v3.b;
	return A3(
		$elm$html$Html$Keyed$node,
		'div',
		_List_fromArray(
			[
				$elm$html$Html$Attributes$id('feed'),
				A2($elm$html$Html$Attributes$attribute, 'role', 'log'),
				A2($elm$html$Html$Attributes$attribute, 'aria-live', 'polite'),
				A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Conversation')
			]),
		_Utils_ap(
			draw(messages),
			_Utils_ap(
				$author$project$View$needsYou(model),
				_Utils_ap(
					draw(dots),
					_Utils_ap(
						$author$project$View$workCard(model),
						_Utils_ap(
							$author$project$View$yourTurn(model),
							A2($author$project$View$empty, model, items)))))));
};
var $author$project$Machine$StopReading = {$: 31};
var $elm$html$Html$Attributes$disabled = $elm$html$Html$Attributes$boolProperty('disabled');
var $author$project$Machine$hint = function (model) {
	var _v0 = model.a;
	switch (_v0.$) {
		case 1:
			var l = _v0.a;
			return l.bj ? 'I can\'t hear anything yet. Keep talking' : (_Utils_eq(l.av, $author$project$Machine$Holding) ? 'Let go to send' : 'Tap again to send, or tap your words to fix them');
		case 2:
			return 'Sending…';
		case 4:
			return 'Sending…';
		case 3:
			var f = _v0.a;
			return A2(
				$elm$core$Maybe$withDefault,
				f._ ? 'Still listening. Words go where your cursor is · ↑ sends' : 'Paused. Tap the mic to keep talking · ↑ sends',
				A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.c2;
					},
					model.n));
		case 5:
			return '';
		default:
			var _v1 = _Utils_Tuple2(model.n, model.w);
			if (!_v1.a.$) {
				var n = _v1.a.a;
				return n.c2;
			} else {
				switch (_v1.b.$) {
					case 2:
						var _v2 = _v1.a;
						return '';
					case 0:
						var _v3 = _v1.a;
						var _v4 = _v1.b;
						return 'Connecting…';
					default:
						var _v5 = _v1.a;
						var _v6 = _v1.b;
						var _v7 = model.c5;
						if (_v7.$ === 1) {
							return 'Reading out loud. Tap to stop';
						} else {
							return _Utils_eq(model.e, $author$project$Machine$NoAgent) ? 'No agents running. Start one in Rex or Herdr on your computer.' : ((!_Utils_eq(
								$author$project$Machine$askingFor(model),
								$elm$core$Maybe$Nothing)) ? (A2(
								$elm$core$Maybe$withDefault,
								'It',
								A2(
									$elm$core$Maybe$map,
									function ($) {
										return $.aH;
									},
									$author$project$Machine$destOf(model))) + ' is waiting on you') : (model.af ? 'Sending when the files are up…' : (((!$elm$core$List$isEmpty(model.i)) && ($elm$core$String$trim(model.l) === '')) ? 'Tap to send, or hold to talk about it' : 'Tap to talk, or hold')));
						}
				}
			}
	}
};
var $author$project$View$line = function (model) {
	var reading = function () {
		var _v0 = _Utils_Tuple2(model.c5, model.a);
		if ((_v0.a.$ === 1) && (!_v0.b.$)) {
			var _v1 = _v0.b;
			return true;
		} else {
			return false;
		}
	}();
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$id('line'),
				A2($elm$html$Html$Attributes$attribute, 'role', 'status')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$button,
				_Utils_ap(
					_List_fromArray(
						[
							$elm$html$Html$Attributes$id('hint'),
							$elm$html$Html$Attributes$disabled(!reading)
						]),
					reading ? _List_fromArray(
						[
							$elm$html$Html$Events$onClick($author$project$Machine$StopReading)
						]) : _List_Nil),
				_List_fromArray(
					[
						$elm$html$Html$text(
						$author$project$Machine$hint(model))
					]))
			]));
};
var $author$project$View$moods = function (model) {
	return A2(
		$elm$core$List$filterMap,
		$elm$core$Basics$identity,
		_List_fromArray(
			[
				function () {
				var _v0 = model.a;
				switch (_v0.$) {
					case 1:
						return $elm$core$Maybe$Just('live');
					case 2:
						return $elm$core$Maybe$Just('live');
					default:
						return $elm$core$Maybe$Nothing;
				}
			}(),
				$author$project$Machine$lasso(model).es ? $elm$core$Maybe$Just('arrow') : $elm$core$Maybe$Nothing,
				function () {
				var _v1 = model.w;
				if (_v1.$ === 2) {
					return $elm$core$Maybe$Just('offline');
				} else {
					return $elm$core$Maybe$Nothing;
				}
			}()
			]));
};
var $author$project$Machine$CloseSession = {$: 13};
var $author$project$View$session = function (model) {
	var _v0 = model.an;
	if (_v0.$ === 1) {
		var w = _v0.a;
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$id('peek'),
					$elm$html$Html$Attributes$class('on'),
					A2($elm$html$Html$Attributes$attribute, 'role', 'dialog'),
					A2($elm$html$Html$Attributes$attribute, 'aria-modal', 'true'),
					A2($elm$html$Html$Attributes$attribute, 'aria-labelledby', 'peekwho')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$id('peekhead')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$b,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$id('peekwho')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(w.aH)
								])),
							A2(
							$elm$html$Html$small,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(w.F)
								])),
							function () {
							var _v1 = w.cR;
							if (!_v1.$) {
								var s = _v1.a;
								return A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('side'),
											$elm$html$Html$Events$onClick(
											$author$project$Machine$CopyText(s.c2))
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Copy')
										]));
							} else {
								return $elm$html$Html$text('');
							}
						}(),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$id('peekx'),
									$elm$html$Html$Attributes$class('side'),
									$elm$html$Html$Events$onClick($author$project$Machine$CloseSession)
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Close')
								]))
						])),
					A3(
					$elm$html$Html$node,
					'yl-screen',
					_List_fromArray(
						[
							$elm$html$Html$Attributes$id('stream'),
							$elm$html$Html$Attributes$class('term'),
							A2(
							$elm$html$Html$Attributes$attribute,
							'text',
							A2(
								$elm$core$Maybe$withDefault,
								'',
								A2(
									$elm$core$Maybe$map,
									function ($) {
										return $.c2;
									},
									w.cR))),
							A2(
							$elm$html$Html$Attributes$attribute,
							'cols',
							A2(
								$elm$core$Maybe$withDefault,
								'80',
								A2(
									$elm$core$Maybe$map,
									A2(
										$elm$core$Basics$composeR,
										function ($) {
											return $.dv;
										},
										$elm$core$String$fromInt),
									w.cR))),
							A2($elm$html$Html$Attributes$attribute, 'aria-label', 'What ' + (w.aH + ' is doing'))
						]),
					_List_Nil)
				]));
	} else {
		return $elm$html$Html$text('');
	}
};
var $author$project$Machine$CloseSheet = {$: 26};
var $author$project$Machine$OpenSheet = function (a) {
	return {$: 25, a: a};
};
var $author$project$Machine$SettingsSheet = {$: 2};
var $author$project$Machine$ToggleTalkBack = {$: 24};
var $author$project$Machine$TryVoice = function (a) {
	return {$: 28, a: a};
};
var $author$project$Machine$UseVoice = function (a) {
	return {$: 29, a: a};
};
var $author$project$Machine$PickAgent = function (a) {
	return {$: 27, a: a};
};
var $elm$html$Html$em = _VirtualDom_node('em');
var $author$project$View$statusWords = function (status) {
	switch (status) {
		case 0:
			return _Utils_Tuple2('working', 'Working');
		case 1:
			return _Utils_Tuple2('blocked', 'Needs you');
		case 2:
			return _Utils_Tuple2('done', 'Done');
		case 3:
			return _Utils_Tuple2('idle', 'Ready');
		case 4:
			return _Utils_Tuple2('', 'Stopped');
		default:
			return _Utils_Tuple2('', '');
	}
};
var $author$project$View$agentRow = F2(
	function (model, a) {
		var here = function () {
			var _v1 = model.e;
			if (_v1.$ === 1) {
				var c = _v1.a;
				return _Utils_eq(c.a$, a.cc.a$);
			} else {
				return false;
			}
		}();
		var _v0 = $author$project$View$statusWords(a.bX);
		var dot = _v0.a;
		var word = _v0.b;
		return A2(
			$elm$html$Html$button,
			_Utils_ap(
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class(
						'row' + (here ? ' sel' : '')),
						$elm$html$Html$Events$onClick(
						$author$project$Machine$PickAgent(a.cc))
					]),
				here ? _List_fromArray(
					[
						A2($elm$html$Html$Attributes$attribute, 'aria-current', 'true')
					]) : _List_Nil),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$i,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dot ' + dot)
						]),
					_List_Nil),
					A2(
					$elm$html$Html$div,
					_List_Nil,
					_List_fromArray(
						[
							A2(
							$elm$html$Html$b,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(a.cc.aH)
								])),
							A2(
							$elm$html$Html$small,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(
									$author$project$View$firstNonEmpty(
										_List_fromArray(
											[a.cp, a.dl])))
								]))
						])),
					A2(
					$elm$html$Html$em,
					_List_Nil,
					_List_fromArray(
						[
							$elm$html$Html$text(word)
						]))
				]));
	});
var $author$project$Machine$agentsByMachine = function (agents) {
	var newest = $elm$core$List$sortBy(
		function (a) {
			return -a.dg;
		});
	var machines = A3(
		$elm$core$List$foldl,
		F2(
			function (m, seen) {
				return A2($elm$core$List$member, m, seen) ? seen : _Utils_ap(
					seen,
					_List_fromArray(
						[m]));
			}),
		_List_Nil,
		A2(
			$elm$core$List$map,
			A2(
				$elm$core$Basics$composeR,
				function ($) {
					return $.cc;
				},
				function ($) {
					return $.bP;
				}),
			newest(agents)));
	return A2(
		$elm$core$List$map,
		function (m) {
			return _Utils_Tuple2(
				(m === '') ? 'This Mac' : m,
				newest(
					A2(
						$elm$core$List$filter,
						function (a) {
							return _Utils_eq(a.cc.bP, m);
						},
						agents)));
		},
		machines);
};
var $author$project$Machine$AnswerLook = {$: 61};
var $author$project$Machine$AnswerSubmit = {$: 57};
var $author$project$Machine$AnswerTyped = function (a) {
	return {$: 56, a: a};
};
var $author$project$Machine$AnswerUndo = {$: 60};
var $author$project$Machine$AnswerPick = function (a) {
	return {$: 55, a: a};
};
var $author$project$Machine$AnswerStep = function (a) {
	return {$: 59, a: a};
};
var $author$project$View$boolText = function (b) {
	return b ? 'true' : 'false';
};
var $author$project$View$prevLine = F2(
	function (a, pr) {
		var _v0 = _Utils_Tuple2(
			$elm$core$List$head(
				A2($elm$core$List$drop, a.dn - 1, a.ak)),
			$elm$core$List$head(
				A2($elm$core$List$drop, a.dn - 1, pr.cK)));
		if ((!_v0.a.$) && (!_v0.b.$)) {
			var label = _v0.a.a;
			var q = _v0.b.a;
			return A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('back'),
						$elm$html$Html$Events$onClick(
						$author$project$Machine$AnswerStep(a.dn - 1))
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(
						$author$project$View$firstNonEmpty(
							_List_fromArray(
								[q.dN, 'Before'])) + ': '),
						A2(
						$elm$html$Html$b,
						_List_Nil,
						_List_fromArray(
							[
								$elm$html$Html$text(label)
							])),
						$elm$html$Html$text(' · change')
					]));
		} else {
			return A2($elm$html$Html$span, _List_Nil, _List_Nil);
		}
	});
var $author$project$View$questionBody = F2(
	function (a, pr) {
		var _v0 = A2($author$project$Machine$currentQuestion, a, pr);
		if (_v0.$ === 1) {
			return _List_Nil;
		} else {
			var q = _v0.a;
			var send = q.d0 ? _List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('pick')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('side first'),
									$elm$html$Html$Attributes$disabled(
									_Utils_eq(a.N, _List_Nil)),
									$elm$html$Html$Events$onClick($author$project$Machine$AnswerSendTicks)
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									_Utils_eq(a.N, _List_Nil) ? 'Tick one or more' : ('Send ' + ($elm$core$String$fromInt(
										$elm$core$List$length(a.N)) + ' picked')))
								]))
						]))
				]) : _List_Nil;
			var picked = function (n) {
				return A2($elm$core$List$member, n, a.N) || _Utils_eq(
					A2(
						$elm$core$Maybe$map,
						function ($) {
							return $.ec;
						},
						a.U),
					$elm$core$Maybe$Just(n));
			};
			var optionRow = F2(
				function (i, o) {
					var sub = o.eh ? 'Say it or type it below' : ((o.d4 && ((o.dB === '') && (!pr.bq))) ? 'Say or type what to do instead' : o.dB);
					var n = i + 1;
					var sel = picked(n);
					return A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$classList(
								_List_fromArray(
									[
										_Utils_Tuple2('row', true),
										_Utils_Tuple2('sel', sel),
										_Utils_Tuple2('other', o.eh),
										_Utils_Tuple2('no', o.d4)
									])),
								$elm$html$Html$Events$onClick(
								$author$project$Machine$AnswerPick(n)),
								A2(
								$elm$html$Html$Attributes$attribute,
								'aria-pressed',
								$author$project$View$boolText(sel))
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('n')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(
										$elm$core$String$fromInt(n))
									])),
								A2(
								$elm$html$Html$div,
								_List_Nil,
								A2(
									$elm$core$List$cons,
									A2(
										$elm$html$Html$b,
										_List_Nil,
										_List_fromArray(
											[
												$elm$html$Html$text(
												o.eh ? 'Other' : o.dW)
											])),
									(sub === '') ? _List_Nil : _List_fromArray(
										[
											A2(
											$elm$html$Html$small,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('w')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text(sub)
												]))
										]))),
								sel ? A3(
								$elm$html$Html$node,
								'yl-icon',
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('chk'),
										A2($elm$html$Html$Attributes$attribute, 'name', 'check'),
										A2($elm$html$Html$Attributes$attribute, 'aria-hidden', 'true')
									]),
								_List_Nil) : $elm$html$Html$text('')
							]));
				});
			var count = $elm$core$List$length(pr.cK);
			var multi = count > 1;
			var kind = multi ? ('Question ' + ($elm$core$String$fromInt(a.dn + 1) + (' of ' + $elm$core$String$fromInt(count)))) : $author$project$View$firstNonEmpty(
				_List_fromArray(
					[pr.c3, q.dN]));
			var steps = multi ? _List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('steps')
						]),
					A2(
						$elm$core$List$indexedMap,
						F2(
							function (i, qq) {
								return A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class(
											'step' + (_Utils_eq(i, a.dn) ? ' on' : ((_Utils_cmp(i, a.dn) < 0) ? ' ok' : ''))),
											$elm$html$Html$Events$onClick(
											$author$project$Machine$AnswerStep(i))
										]),
									_Utils_ap(
										(_Utils_cmp(i, a.dn) < 0) ? _List_fromArray(
											[
												$author$project$View$icon('check')
											]) : _List_Nil,
										_List_fromArray(
											[
												$elm$html$Html$text(
												$author$project$View$firstNonEmpty(
													_List_fromArray(
														[
															qq.dN,
															'Question ' + $elm$core$String$fromInt(i + 1)
														])))
											])));
							}),
						pr.cK))
				]) : _List_Nil;
			var nav = multi ? _List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('stepnav')
						]),
					_List_fromArray(
						[
							function () {
							var _v1 = _Utils_Tuple2(
								$elm$core$List$head(
									A2($elm$core$List$drop, a.dn - 1, a.ak)),
								$elm$core$List$head(
									A2($elm$core$List$drop, a.dn + 1, pr.cK)));
							if (!_v1.b.$) {
								var next = _v1.b.a;
								return (!a.dn) ? A2(
									$elm$html$Html$span,
									_List_Nil,
									_List_fromArray(
										[
											$elm$html$Html$text(
											'Then: ' + $author$project$View$firstNonEmpty(
												_List_fromArray(
													[next.dN, 'the next question'])))
										])) : A2($author$project$View$prevLine, a, pr);
							} else {
								return A2($author$project$View$prevLine, a, pr);
							}
						}(),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(
									$elm$core$String$fromInt(a.dn + 1) + (' / ' + $elm$core$String$fromInt(count)))
								]))
						]))
				]) : _List_Nil;
			var cmd = (pr.b8 === '') ? _List_Nil : _List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('cmd')
						]),
					A2(
						$elm$core$List$cons,
						$elm$html$Html$text(pr.b8),
						(pr.cd === '') ? _List_Nil : _List_fromArray(
							[
								A2(
								$elm$html$Html$small,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text(pr.cd)
									]))
							])))
				]);
			return _Utils_ap(
				steps,
				_Utils_ap(
					(kind === '') ? _List_Nil : _List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('kind')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(kind)
								]))
						]),
					_Utils_ap(
						_List_fromArray(
							[
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('ask-h')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(q.ek)
									]))
							]),
						_Utils_ap(
							cmd,
							_Utils_ap(
								_List_fromArray(
									[
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('rows')
											]),
										A2($elm$core$List$indexedMap, optionRow, q.cA))
									]),
								_Utils_ap(send, nav))))));
		}
	});
var $elm$core$Dict$member = F2(
	function (key, dict) {
		var _v0 = A2($elm$core$Dict$get, key, dict);
		if (!_v0.$) {
			return true;
		} else {
			return false;
		}
	});
var $author$project$Machine$waitingOn = F2(
	function (model, d) {
		return A2(
			$elm$core$Dict$member,
			$author$project$Api$terminalToString(d.a$),
			model.o);
	});
var $author$project$View$answerSheet = F2(
	function (model, a) {
		var prompt = A2($author$project$Machine$promptOf, model, a.cc);
		var noDefault = function (msg) {
			return $elm$json$Json$Decode$succeed(
				_Utils_Tuple2(msg, true));
		};
		var machine = (a.cc.bP === '') ? $author$project$Machine$computerName(model) : a.cc.bP;
		var look = function (why) {
			return _List_fromArray(
				[
					A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('note')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(why)
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('ways')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('side first'),
									$elm$html$Html$Events$onClick($author$project$Machine$AnswerLook)
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Look at its terminal')
								]))
						]))
				]);
		};
		var listening = function () {
			var _v12 = model.a;
			switch (_v12.$) {
				case 1:
					var li = _v12.a;
					return $elm$core$Maybe$Just(
						$author$project$Machine$wordsOf(li.c));
				case 2:
					var f = _v12.a;
					return $elm$core$Maybe$Just(
						$author$project$Machine$wordsOf(f.c));
				default:
					return $elm$core$Maybe$Nothing;
			}
		}();
		var l = $author$project$Machine$lasso(model);
		var here = _Utils_eq(
			A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.a$;
				},
				$author$project$Machine$destOf(model)),
			$elm$core$Maybe$Just(a.cc.a$));
		var hint = function () {
			var _v5 = _Utils_Tuple3(a.U, a.G, prompt);
			_v5$0:
			while (true) {
				if (!_v5.c.$) {
					if (!_v5.a.$) {
						break _v5$0;
					} else {
						if (_v5.b.$ === 1) {
							var _v6 = _v5.b;
							var pr = _v5.c.a;
							return A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('sayhint')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(
										($elm$core$List$length(pr.cK) > 1) ? 'Sending your answers…' : 'Sending…')
									]));
						} else {
							var pr = _v5.c.a;
							return A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('sayhint')
									]),
								function () {
									if (!here) {
										return _List_fromArray(
											[
												$elm$html$Html$text('Answers go to '),
												A2(
												$elm$html$Html$b,
												_List_Nil,
												_List_fromArray(
													[
														$elm$html$Html$text(a.cc.aH)
													])),
												$elm$html$Html$text(
												' · you stay in ' + A2(
													$elm$core$Maybe$withDefault,
													'this chat',
													A2(
														$elm$core$Maybe$map,
														function ($) {
															return $.aH;
														},
														$author$project$Machine$destOf(model))))
											]);
									} else {
										var _v7 = _Utils_Tuple2(
											pr.bq,
											A2(
												$elm$core$Maybe$map,
												function ($) {
													return $.d0;
												},
												A2($author$project$Machine$currentQuestion, a, pr)));
										_v7$1:
										while (true) {
											switch (_v7.a) {
												case 4:
													var _v8 = _v7.a;
													return _List_Nil;
												case 2:
													if ((!_v7.b.$) && _v7.b.a) {
														break _v7$1;
													} else {
														var _v9 = _v7.a;
														return _List_fromArray(
															[
																$elm$html$Html$text('Tap one, or say it. Then the next question.')
															]);
													}
												case 1:
													if ((!_v7.b.$) && _v7.b.a) {
														break _v7$1;
													} else {
														var _v10 = _v7.a;
														return _List_fromArray(
															[
																$elm$html$Html$text('Tap one, say '),
																A2(
																$elm$html$Html$b,
																_List_Nil,
																_List_fromArray(
																	[
																		$elm$html$Html$text('“the first one”')
																	])),
																$elm$html$Html$text(', or say your own')
															]);
													}
												case 3:
													if ((!_v7.b.$) && _v7.b.a) {
														break _v7$1;
													} else {
														var _v11 = _v7.a;
														return _List_fromArray(
															[
																$elm$html$Html$text('Tap one, or say '),
																A2(
																$elm$html$Html$b,
																_List_Nil,
																_List_fromArray(
																	[
																		$elm$html$Html$text('“yes”')
																	]))
															]);
													}
												default:
													if ((!_v7.b.$) && _v7.b.a) {
														break _v7$1;
													} else {
														return _List_fromArray(
															[
																$elm$html$Html$text('Tap an answer, or say '),
																A2(
																$elm$html$Html$b,
																_List_Nil,
																_List_fromArray(
																	[
																		$elm$html$Html$text('“yes”')
																	])),
																$elm$html$Html$text(' or '),
																A2(
																$elm$html$Html$b,
																_List_Nil,
																_List_fromArray(
																	[
																		$elm$html$Html$text('“two”')
																	]))
															]);
													}
											}
										}
										return _List_fromArray(
											[
												$elm$html$Html$text('Tap the ones you want, then Send')
											]);
									}
								}());
						}
					}
				} else {
					if (!_v5.a.$) {
						break _v5$0;
					} else {
						return $elm$html$Html$text('');
					}
				}
			}
			var pick = _v5.a.a;
			return A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('sayhint undo'),
						$elm$html$Html$Events$onClick($author$project$Machine$AnswerUndo)
					]),
				(pick.ec > 0) ? _List_fromArray(
					[
						$elm$html$Html$text('Picked '),
						A2(
						$elm$html$Html$b,
						_List_Nil,
						_List_fromArray(
							[
								$elm$html$Html$text(
								$elm$core$String$fromInt(pick.ec))
							])),
						$elm$html$Html$text(' · sending in a moment · tap to undo')
					]) : _List_fromArray(
					[
						$elm$html$Html$text('Sending your words in a moment · tap to undo')
					]));
		}();
		var heard = function () {
			var _v3 = _Utils_Tuple2(listening, a.U);
			if (!_v3.a.$) {
				var w = _v3.a.a;
				return (w === '') ? $elm$html$Html$text('') : A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('heard')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('“' + (w + '”'))
						]));
			} else {
				if (!_v3.b.$) {
					var _v4 = _v3.a;
					var pick = _v3.b.a;
					return A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('heard')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('“' + (pick.c + '”'))
							]));
				} else {
					return $elm$html$Html$text('');
				}
			}
		}();
		var canAnswer = A2(
			$elm$core$Maybe$withDefault,
			false,
			A2(
				$elm$core$Maybe$map,
				function (k) {
					return k !== 4;
				},
				A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.bq;
					},
					prompt)));
		var body = function () {
			var _v0 = _Utils_Tuple2(prompt, a.G);
			if (_v0.a.$ === 1) {
				var _v1 = _v0.a;
				var waiting = A2($author$project$Machine$waitingOn, model, a.cc);
				return waiting ? _List_fromArray(
					[
						A2(
						$elm$html$Html$p,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('note')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Reading what it asks…')
							]))
					]) : look('It isn\'t waiting on you anymore.');
			} else {
				var pr = _v0.a.a;
				var state = _v0.b;
				return _Utils_ap(
					function () {
						if (state.$ === 2) {
							var why = state.a;
							return A2(
								$elm$core$List$cons,
								A2(
									$elm$html$Html$p,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('note bad')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(why)
										])),
								_List_fromArray(
									[
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('ways')
											]),
										_List_fromArray(
											[
												A2(
												$elm$html$Html$button,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('side first'),
														$elm$html$Html$Events$onClick($author$project$Machine$AnswerLook)
													]),
												_List_fromArray(
													[
														$elm$html$Html$text('Look at its terminal')
													]))
											]))
									]));
						} else {
							return _List_Nil;
						}
					}(),
					(pr.bq === 4) ? _Utils_ap(
						_List_fromArray(
							[
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('kind')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Needs you')
									])),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('ask-h')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('It’s asking something I can’t read here.')
									]))
							]),
						look('Look at its terminal to see the question and answer it there.')) : A2($author$project$View$questionBody, a, pr));
			}
		}();
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$id('sheet'),
					$elm$html$Html$Attributes$class('on ask'),
					A2(
					$elm$html$Html$Events$on,
					'click',
					A2(
						$elm$json$Json$Decode$andThen,
						function (id) {
							return (id === 'sheet') ? $elm$json$Json$Decode$succeed($author$project$Machine$CloseSheet) : $elm$json$Json$Decode$fail('inside');
						},
						A2(
							$elm$json$Json$Decode$at,
							_List_fromArray(
								['target', 'id']),
							$elm$json$Json$Decode$string)))
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$id('panel'),
							$elm$html$Html$Attributes$class('ask'),
							A2($elm$html$Html$Attributes$attribute, 'role', 'dialog'),
							A2($elm$html$Html$Attributes$attribute, 'aria-modal', 'true'),
							A2($elm$html$Html$Attributes$attribute, 'aria-label', a.cc.aH + ' needs you')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('ask-top')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$i,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('dot blocked')
										]),
									_List_Nil),
									A2(
									$elm$html$Html$span,
									_List_Nil,
									_List_fromArray(
										[
											A2(
											$elm$html$Html$b,
											_List_Nil,
											_List_fromArray(
												[
													$elm$html$Html$text(a.cc.aH)
												])),
											$elm$html$Html$text(' needs you · ' + machine)
										])),
									A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('side done'),
											$elm$html$Html$Events$onClick($author$project$Machine$CloseSheet)
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Later')
										]))
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('scroll')
								]),
							body),
							heard,
							hint,
							canAnswer ? A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('sheetbar')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$form,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('box'),
											$elm$html$Html$Events$onSubmit($author$project$Machine$AnswerSubmit)
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$input,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$id('anst'),
													$elm$html$Html$Attributes$value(a.l),
													$elm$html$Html$Events$onInput($author$project$Machine$AnswerTyped),
													A2($elm$html$Html$Attributes$attribute, 'enterkeyhint', 'send'),
													A2($elm$html$Html$Attributes$attribute, 'autocomplete', 'off'),
													$elm$html$Html$Attributes$placeholder(
													(!_Utils_eq(listening, $elm$core$Maybe$Nothing)) ? 'Listening…' : 'Or type an answer')
												]),
											_List_Nil)
										])),
									A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class(
											'lasso ' + $author$project$View$stateClass(l.G)),
											A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Say your answer'),
											A2(
											$elm$html$Html$Events$preventDefaultOn,
											'pointerdown',
											noDefault($author$project$Machine$PressDown)),
											A2(
											$elm$html$Html$Events$preventDefaultOn,
											'pointerup',
											noDefault($author$project$Machine$PressUp)),
											A2(
											$elm$html$Html$Events$preventDefaultOn,
											'pointercancel',
											noDefault($author$project$Machine$PressUp))
										]),
									_List_fromArray(
										[
											$author$project$View$icon('lasso')
										]))
								])) : A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('sheetbar empty')
								]),
							_List_Nil)
						]))
				]));
	});
var $author$project$Machine$AskRemove = function (a) {
	return {$: 38, a: a};
};
var $author$project$Machine$Remove = {$: 39};
var $author$project$Machine$RemovingHere = {$: 1};
var $author$project$Machine$RemovingOther = function (a) {
	return {$: 2, a: a};
};
var $author$project$Machine$ScanCode = {$: 36};
var $author$project$Machine$GoTo = function (a) {
	return {$: 33, a: a};
};
var $author$project$View$goingNote = F2(
	function (model, c) {
		var _v0 = model.Z;
		switch (_v0.$) {
			case 1:
				var other = _v0.a;
				return _Utils_eq(other, c) ? 'Opening…' : '';
			case 2:
				var other = _v0.a;
				return _Utils_eq(other, c) ? 'Can’t reach it. It may be asleep, or its phone companion app is off.' : '';
			default:
				return '';
		}
	});
var $author$project$View$row = F5(
	function (msg, title, more, note, cls) {
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('row ' + cls),
					$elm$html$Html$Events$onClick(msg)
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_Nil,
					A2(
						$elm$core$List$cons,
						A2(
							$elm$html$Html$b,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(title)
								])),
						more)),
					(note === '') ? $elm$html$Html$text('') : A2(
					$elm$html$Html$em,
					_List_Nil,
					_List_fromArray(
						[
							$elm$html$Html$text(note)
						]))
				]));
	});
var $author$project$View$computerRow = F2(
	function (model, c) {
		var note = A2($author$project$View$goingNote, model, c);
		return A5(
			$author$project$View$row,
			$author$project$Machine$GoTo(c),
			c.aH,
			(note === '') ? _List_Nil : _List_fromArray(
				[
					A2(
					$elm$html$Html$small,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('w')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(note)
						]))
				]),
			'',
			'');
	});
var $elm$html$Html$h2 = _VirtualDom_node('h2');
var $author$project$View$computersList = function (model) {
	var trouble = function () {
		var _v0 = model.w;
		if (_v0.$ === 2) {
			if (!_v0.a) {
				var _v1 = _v0.a;
				return _List_fromArray(
					[
						A2(
						$elm$html$Html$small,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('w')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Can’t reach it now.')
							]))
					]);
			} else {
				var _v2 = _v0.a;
				return _List_fromArray(
					[
						A2(
						$elm$html$Html$small,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('w')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('It has a new code. Scan it to connect again.')
							]))
					]);
			}
		} else {
			return _List_Nil;
		}
	}();
	var removable = F3(
		function (what, name, shownRow) {
			return (model.aj && (!model.a8)) ? (_Utils_eq(model.ae, what) ? A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('row sure')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_Nil,
						_List_fromArray(
							[
								A2(
								$elm$html$Html$b,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text('Remove ' + (name + '?'))
									])),
								A2(
								$elm$html$Html$small,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('w')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Only from this iPhone. Scan its code to add it again.')
									]))
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('side'),
								$elm$html$Html$Events$onClick(
								$author$project$Machine$AskRemove($author$project$Machine$NotRemoving))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Keep')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('side danger'),
								$elm$html$Html$Events$onClick($author$project$Machine$Remove)
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Remove')
							]))
					])) : A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('comp')
					]),
				_List_fromArray(
					[
						shownRow,
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('rm'),
								$elm$html$Html$Events$onClick(
								$author$project$Machine$AskRemove(what)),
								A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Remove ' + name)
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Remove')
							]))
					]))) : shownRow;
		});
	return _List_fromArray(
		[
			A2(
			$elm$html$Html$h2,
			_List_Nil,
			_List_fromArray(
				[
					$elm$html$Html$text('Computers')
				])),
			A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('rows')
				]),
			A2(
				$elm$core$List$cons,
				A3(
					removable,
					$author$project$Machine$RemovingHere,
					$author$project$Machine$computerName(model),
					A5(
						$author$project$View$row,
						$author$project$Machine$CloseSheet,
						$author$project$Machine$computerName(model),
						trouble,
						'✓',
						'sel')),
				_Utils_ap(
					A2(
						$elm$core$List$map,
						function (c) {
							return A3(
								removable,
								$author$project$Machine$RemovingOther(c),
								c.aH,
								A2($author$project$View$computerRow, model, c));
						},
						model.dw),
					model.aj ? _List_fromArray(
						[
							A5(
							$author$project$View$row,
							$author$project$Machine$ScanCode,
							'Scan a code',
							_List_fromArray(
								[
									A2(
									$elm$html$Html$small,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('w')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Add a computer, or connect one again.')
										]))
								]),
							'›',
							'')
						]) : _List_Nil)))
		]);
};
var $elm$core$List$concatMap = F2(
	function (f, list) {
		return $elm$core$List$concat(
			A2($elm$core$List$map, f, list));
	});
var $author$project$View$served = function (model) {
	return A2(
		$elm$html$Html$button,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('from'),
				$elm$html$Html$Events$onClick(
				$author$project$Machine$OpenSheet($author$project$Machine$SettingsSheet))
			]),
		_List_fromArray(
			[
				$elm$html$Html$text(
				'Served from ' + ($author$project$Machine$computerName(model) + ' ›'))
			]));
};
var $author$project$Machine$WayScan = {$: 1};
var $author$project$Machine$WayTailscale = {$: 2};
var $author$project$Machine$WayTo = function (a) {
	return {$: 3, a: a};
};
var $author$project$Machine$WayTryAgain = {$: 0};
var $author$project$Machine$capital = function (s) {
	return (s === 'your computer') ? 'Your computer' : s;
};
var $author$project$Machine$stuck = function (model) {
	var scan = A2(
		$author$project$Machine$when,
		model.aj,
		_List_fromArray(
			[$author$project$Machine$WayScan]));
	var others = A2($elm$core$List$map, $author$project$Machine$WayTo, model.dw);
	var name = $author$project$Machine$computerName(model);
	var _v0 = model.w;
	if (_v0.$ === 2) {
		if (!_v0.a) {
			var _v1 = _v0.a;
			return model.bz ? $elm$core$Maybe$Just(
				{
					df: 'It\'s how this iPhone reaches ' + (name + '. Turn it on, then come back.'),
					c3: 'Tailscale is off on this iPhone.',
					b$: A2(
						$elm$core$List$cons,
						$author$project$Machine$WayTailscale,
						A2(
							$elm$core$List$cons,
							$author$project$Machine$WayTryAgain,
							_Utils_ap(scan, others)))
				}) : $elm$core$Maybe$Just(
				{
					df: 'Is it awake, with Yo Lasso running and Tailscale on? Anything on its way shows up when it\'s back.',
					c3: 'Can\'t reach ' + (name + '.'),
					b$: A2(
						$elm$core$List$cons,
						$author$project$Machine$WayTryAgain,
						_Utils_ap(scan, others))
				});
		} else {
			var _v2 = _v0.a;
			return $elm$core$Maybe$Just(
				{
					df: 'Scan the code Yo Lasso shows there to connect again.',
					c3: $author$project$Machine$capital(name) + ' has a new code.',
					b$: _Utils_ap(
						model.aj ? _List_fromArray(
							[$author$project$Machine$WayScan]) : _List_fromArray(
							[$author$project$Machine$WayTryAgain]),
						others)
				});
		}
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$View$couldnt = F2(
	function (model, way) {
		var _v0 = _Utils_Tuple2(way, model.Z);
		if ((_v0.a.$ === 3) && (_v0.b.$ === 2)) {
			var c = _v0.a.a;
			var other = _v0.b.a;
			return _Utils_eq(other, c) ? $elm$core$Maybe$Just(
				A2(
					$elm$html$Html$p,
					_List_Nil,
					_List_fromArray(
						[
							$elm$html$Html$text('Can’t reach ' + (c.aH + ' either.'))
						]))) : $elm$core$Maybe$Nothing;
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $author$project$Machine$OpenTailscale = {$: 37};
var $author$project$View$wayButton = F3(
	function (model, i, way) {
		var _v0 = function () {
			switch (way.$) {
				case 0:
					return _Utils_Tuple2(
						$author$project$Machine$TryAgain,
						model.bD ? 'Trying…' : 'Try again');
				case 1:
					return _Utils_Tuple2($author$project$Machine$ScanCode, 'Scan a code');
				case 2:
					return _Utils_Tuple2($author$project$Machine$OpenTailscale, 'Open Tailscale');
				default:
					var c = way.a;
					return _Utils_Tuple2(
						$author$project$Machine$GoTo(c),
						function () {
							var _v2 = model.Z;
							if (_v2.$ === 1) {
								var other = _v2.a;
								return _Utils_eq(other, c) ? 'Opening…' : ('Use ' + c.aH);
							} else {
								return 'Use ' + c.aH;
							}
						}());
			}
		}();
		var msg = _v0.a;
		var label = _v0.b;
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$classList(
					_List_fromArray(
						[
							_Utils_Tuple2('side', true),
							_Utils_Tuple2('first', !i)
						])),
					$elm$html$Html$Events$onClick(msg)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(label)
				]));
	});
var $author$project$View$stuckPanel = function (model) {
	var _v0 = $author$project$Machine$stuck(model);
	if (!_v0.$) {
		var s = _v0.a;
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('stuck'),
					A2($elm$html$Html$Attributes$attribute, 'role', 'alert')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$b,
					_List_Nil,
					_List_fromArray(
						[
							$elm$html$Html$text(s.c3)
						])),
					A2(
					$elm$html$Html$p,
					_List_Nil,
					_List_fromArray(
						[
							$elm$html$Html$text(s.df)
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('ways')
						]),
					A2(
						$elm$core$List$indexedMap,
						$author$project$View$wayButton(model),
						s.b$)),
					A2(
					$elm$html$Html$div,
					_List_Nil,
					A2(
						$elm$core$List$filterMap,
						$author$project$View$couldnt(model),
						s.b$))
				]));
	} else {
		return $elm$html$Html$text('');
	}
};
var $elm$html$Html$h1 = _VirtualDom_node('h1');
var $author$project$View$titled = F2(
	function (title, back) {
		return A2(
			$elm$html$Html$h1,
			_List_Nil,
			_List_fromArray(
				[
					function () {
					if (!back.$) {
						var msg = back.a;
						return A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Events$onClick(msg),
									A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Back')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('‹')
								]));
					} else {
						return $elm$html$Html$text('');
					}
				}(),
					$elm$html$Html$text(title),
					A2(
					$elm$html$Html$button,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('side done'),
							$elm$html$Html$Events$onClick($author$project$Machine$CloseSheet)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Done')
						]))
				]));
	});
var $author$project$View$toggle = F4(
	function (title, about, on, msg) {
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('row'),
					A2($elm$html$Html$Attributes$attribute, 'role', 'switch'),
					A2(
					$elm$html$Html$Attributes$attribute,
					'aria-checked',
					$author$project$View$boolText(on)),
					$elm$html$Html$Events$onClick(msg)
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_Nil,
					_List_fromArray(
						[
							A2(
							$elm$html$Html$b,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(title)
								])),
							A2(
							$elm$html$Html$small,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('w')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(about)
								]))
						])),
					A2(
					$elm$html$Html$i,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('sw')
						]),
					_List_Nil)
				]));
	});
var $author$project$View$voiceOf = function (model) {
	var _v0 = _Utils_Tuple2(model.r, model.e);
	if (!_v0.a.$) {
		if (_v0.b.$ === 1) {
			var h = _v0.a.a;
			var _v1 = _v0.b;
			var d = _v1.a;
			return A2(
				$elm$core$Maybe$withDefault,
				h.dA,
				A2(
					$elm$core$Maybe$andThen,
					function (v) {
						return (v === '') ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(v);
					},
					A2(
						$elm$core$Maybe$map,
						function ($) {
							return $.c5;
						},
						$elm$core$List$head(
							A2(
								$elm$core$List$filter,
								function (a) {
									return _Utils_eq(a.cc.a$, d.a$);
								},
								h.di)))));
		} else {
			var h = _v0.a.a;
			var _v2 = _v0.b;
			return h.dA;
		}
	} else {
		return '';
	}
};
var $author$project$View$sheet = function (model) {
	var panel = F2(
		function (title, body) {
			return A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$id('sheet'),
						$elm$html$Html$Attributes$class('on'),
						A2(
						$elm$html$Html$Events$on,
						'click',
						A2(
							$elm$json$Json$Decode$andThen,
							function (id) {
								return (id === 'sheet') ? $elm$json$Json$Decode$succeed($author$project$Machine$CloseSheet) : $elm$json$Json$Decode$fail('inside');
							},
							A2(
								$elm$json$Json$Decode$at,
								_List_fromArray(
									['target', 'id']),
								$elm$json$Json$Decode$string)))
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$id('panel'),
								A2($elm$html$Html$Attributes$attribute, 'role', 'dialog'),
								A2($elm$html$Html$Attributes$attribute, 'aria-modal', 'true'),
								A2($elm$html$Html$Attributes$attribute, 'aria-label', title)
							]),
						body)
					]));
		});
	var _v0 = model.g;
	switch (_v0.$) {
		case 0:
			return $elm$html$Html$text('');
		case 4:
			var a = _v0.a;
			return A2($author$project$View$answerSheet, model, a);
		case 1:
			return A2(
				panel,
				'Open agents',
				A2(
					$elm$core$List$cons,
					A2($author$project$View$titled, 'Open agents', $elm$core$Maybe$Nothing),
					A2(
						$elm$core$List$cons,
						$author$project$View$served(model),
						function () {
							var _v1 = model.r;
							if (!_v1.$) {
								var h = _v1.a;
								return _Utils_eq(h.di, _List_Nil) ? _List_fromArray(
									[
										A2(
										$elm$html$Html$p,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('none')
											]),
										_List_fromArray(
											[
												$elm$html$Html$text('No agents running. Start one in Rex or Herdr on your computer.')
											]))
									]) : A2(
									$elm$core$List$concatMap,
									function (_v2) {
										var machine = _v2.a;
										var agents = _v2.b;
										return _List_fromArray(
											[
												A2(
												$elm$html$Html$h2,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('machine')
													]),
												_List_fromArray(
													[
														$elm$html$Html$text(machine)
													])),
												A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('rows')
													]),
												A2(
													$elm$core$List$map,
													$author$project$View$agentRow(model),
													agents))
											]);
									},
									$author$project$Machine$agentsByMachine(h.di));
							} else {
								return _Utils_eq(
									$author$project$Machine$stuck(model),
									$elm$core$Maybe$Nothing) ? _List_fromArray(
									[
										A2(
										$elm$html$Html$p,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('none')
											]),
										_List_fromArray(
											[
												$elm$html$Html$text('Connecting…')
											]))
									]) : _List_fromArray(
									[
										$author$project$View$stuckPanel(model)
									]);
							}
						}())));
		case 2:
			return A2(
				panel,
				'Settings',
				_Utils_ap(
					_List_fromArray(
						[
							A2($author$project$View$titled, 'Settings', $elm$core$Maybe$Nothing),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('rows')
								]),
							_List_fromArray(
								[
									A4($author$project$View$toggle, 'Talk back', 'Read replies out loud.', !model.z, $author$project$Machine$ToggleTalkBack)
								]))
						]),
					_Utils_ap(
						function () {
							var _v3 = model.e;
							if (_v3.$ === 1) {
								var d = _v3.a;
								return _List_fromArray(
									[
										A2(
										$elm$html$Html$h2,
										_List_Nil,
										_List_fromArray(
											[
												$elm$html$Html$text(d.aH)
											])),
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('rows')
											]),
										_List_fromArray(
											[
												A5(
												$author$project$View$row,
												$author$project$Machine$OpenSheet(
													$author$project$Machine$VoiceSheet($elm$core$Maybe$Nothing)),
												'Voice',
												_List_Nil,
												$author$project$View$voiceOf(model) + ' ›',
												''),
												A5(
												$author$project$View$row,
												$author$project$Machine$OpenSession,
												'Open the session',
												_List_fromArray(
													[
														A2(
														$elm$html$Html$small,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('w')
															]),
														_List_fromArray(
															[
																$elm$html$Html$text('Everything it’s doing, live.')
															]))
													]),
												'›',
												'')
											]))
									]);
							} else {
								return _List_Nil;
							}
						}(),
						_Utils_ap(
							$author$project$View$computersList(model),
							_Utils_ap(
								model.a8 ? _List_fromArray(
									[
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('rows'),
												A2($elm$html$Html$Attributes$style, 'margin-top', '14px')
											]),
										_List_fromArray(
											[
												A5(
												$author$project$View$row,
												$author$project$Machine$LeaveDemo,
												'Leave the demo',
												_List_fromArray(
													[
														A2(
														$elm$html$Html$small,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('w')
															]),
														_List_fromArray(
															[
																$elm$html$Html$text('Back to the start, to connect your Mac.')
															]))
													]),
												'',
												'')
											]))
									]) : _List_Nil,
								(model.df === '') ? _List_Nil : _List_fromArray(
									[
										A2(
										$elm$html$Html$p,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('version')
											]),
										_List_fromArray(
											[
												$elm$html$Html$text(model.df)
											]))
									]))))));
		default:
			var trying = _v0.a;
			var voices = A2(
				$elm$core$Maybe$withDefault,
				_List_Nil,
				A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.eF;
					},
					model.r));
			return A2(
				panel,
				'Voice',
				_Utils_ap(
					_List_fromArray(
						[
							A2(
							$author$project$View$titled,
							'Voice',
							$elm$core$Maybe$Just(
								$author$project$Machine$OpenSheet($author$project$Machine$SettingsSheet))),
							_Utils_eq(voices, _List_Nil) ? A2(
							$elm$html$Html$p,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('none')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('This computer has no other voices.')
								])) : A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('rows')
								]),
							A2(
								$elm$core$List$map,
								function (v) {
									return A5(
										$author$project$View$row,
										$author$project$Machine$TryVoice(v.aH),
										v.aH,
										_List_fromArray(
											[
												A2(
												$elm$html$Html$small,
												_List_Nil,
												_List_fromArray(
													[
														$elm$html$Html$text(v.df)
													]))
											]),
										_Utils_eq(
											$elm$core$Maybe$Just(v.aH),
											trying) ? '' : (_Utils_eq(
											v.aH,
											$author$project$View$voiceOf(model)) ? 'Now' : ''),
										(_Utils_eq(
											$elm$core$Maybe$Just(v.aH),
											trying) || (_Utils_eq(trying, $elm$core$Maybe$Nothing) && _Utils_eq(
											v.aH,
											$author$project$View$voiceOf(model)))) ? 'sel' : '');
								},
								voices))
						]),
					function () {
						if (!trying.$) {
							var name = trying.a;
							return _List_fromArray(
								[
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('pick')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$button,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('side'),
													$elm$html$Html$Events$onClick(
													$author$project$Machine$UseVoice(
														{dL: false}))
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Use ' + (name + ' here'))
												])),
											A2(
											$elm$html$Html$button,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('side'),
													$elm$html$Html$Events$onClick(
													$author$project$Machine$UseVoice(
														{dL: true}))
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('For everyone')
												]))
										]))
								]);
						} else {
							return _List_Nil;
						}
					}()));
	}
};
var $author$project$Machine$HerdSheet = {$: 1};
var $author$project$View$connectionWord = function (model) {
	var _v0 = model.w;
	switch (_v0.$) {
		case 0:
			return 'Connecting…';
		case 1:
			return '';
		default:
			return (model.dP === '') ? 'Offline' : ('Offline · ' + model.dP);
	}
};
var $elm$html$Html$header = _VirtualDom_node('header');
var $author$project$View$placeOf = function (d) {
	return (d.cY !== '') ? _Utils_ap(
		d.cY,
		(d.bP !== '') ? (' on ' + d.bP) : '') : ((d.bP !== '') ? ('on ' + d.bP) : '');
};
var $author$project$View$statusOf = F2(
	function (model, d) {
		var stopped = A2(
			$elm$core$Maybe$withDefault,
			false,
			A2(
				$elm$core$Maybe$map,
				function (l) {
					return _Utils_eq(l.a$, d.a$) && (!l.eJ);
				},
				model.T));
		var fromHerd = A2(
			$elm$core$Maybe$map,
			A2(
				$elm$core$Basics$composeR,
				function ($) {
					return $.bX;
				},
				$author$project$View$statusWords),
			A2(
				$elm$core$Maybe$andThen,
				function (h) {
					return $elm$core$List$head(
						A2(
							$elm$core$List$filter,
							function (a) {
								return _Utils_eq(a.cc.a$, d.a$);
							},
							h.di));
				},
				model.r));
		if (!_Utils_eq(model.w, $author$project$Machine$Online)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = model.I;
			switch (_v0.$) {
				case 1:
					return $elm$core$Maybe$Just(
						$author$project$View$statusWords(0));
				case 0:
					return (stopped && _Utils_eq(
						A2($elm$core$Maybe$map, $elm$core$Tuple$first, fromHerd),
						$elm$core$Maybe$Just('working'))) ? $elm$core$Maybe$Just(
						$author$project$View$statusWords(2)) : fromHerd;
				default:
					return $elm$core$Maybe$Just(
						$author$project$View$statusWords(2));
			}
		}
	});
var $author$project$View$top = function (model) {
	var on = !model.z;
	var _v0 = function () {
		var _v1 = model.e;
		if (_v1.$ === 1) {
			var d = _v1.a;
			return _Utils_Tuple3(
				d.aH,
				A2(
					$elm$core$Maybe$withDefault,
					'',
					A2(
						$elm$core$Maybe$map,
						$elm$core$Tuple$first,
						A2($author$project$View$statusOf, model, d))),
				function () {
					var _v2 = model.w;
					if (_v2.$ === 2) {
						return $author$project$View$connectionWord(model);
					} else {
						return A2(
							$elm$core$String$join,
							' · ',
							A2(
								$elm$core$List$filter,
								$elm$core$Basics$neq(''),
								_List_fromArray(
									[
										$author$project$View$connectionWord(model),
										A2(
										$elm$core$Maybe$withDefault,
										'',
										A2(
											$elm$core$Maybe$map,
											$elm$core$Tuple$second,
											A2($author$project$View$statusOf, model, d))),
										$author$project$View$placeOf(d)
									])));
					}
				}());
		} else {
			return _Utils_Tuple3(
				'Yo Lasso',
				'',
				$author$project$View$connectionWord(model));
		}
	}();
	var name = _v0.a;
	var dot = _v0.b;
	var line_ = _v0.c;
	return A2(
		$elm$html$Html$header,
		_List_Nil,
		_List_fromArray(
			[
				A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('ib'),
						$elm$html$Html$Attributes$id('gear'),
						$elm$html$Html$Events$onClick(
						$author$project$Machine$OpenSheet($author$project$Machine$SettingsSheet)),
						A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Settings')
					]),
				_List_fromArray(
					[
						$author$project$View$icon('gear')
					])),
				A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$id('who'),
						$elm$html$Html$Events$onClick(
						$author$project$Machine$OpenSheet($author$project$Machine$HerdSheet)),
						A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Switch agent. Now ' + name)
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$b,
						_List_Nil,
						_List_fromArray(
							[
								$elm$html$Html$text(name)
							])),
						A2(
						$elm$html$Html$small,
						_List_Nil,
						_List_fromArray(
							[
								A2(
								$elm$html$Html$i,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('dot ' + dot)
									]),
								_List_Nil),
								A2(
								$elm$html$Html$span,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text(line_)
									]))
							]))
					])),
				A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('ib'),
						$elm$html$Html$Attributes$id('back'),
						$elm$html$Html$Events$onClick($author$project$Machine$ToggleTalkBack),
						A2($elm$html$Html$Attributes$attribute, 'role', 'switch'),
						A2(
						$elm$html$Html$Attributes$attribute,
						'aria-checked',
						$author$project$View$boolText(on)),
						A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Talk back')
					]),
				_List_fromArray(
					[
						$author$project$View$icon(
						on ? 'speaker-on' : 'speaker-off')
					]))
			]));
};
var $author$project$Machine$CloseViewer = {$: 50};
var $author$project$Machine$ShareFile = function (a) {
	return {$: 52, a: a};
};
var $author$project$Machine$ShowSlide = function (a) {
	return {$: 48, a: a};
};
var $author$project$Machine$ViewerAt = function (a) {
	return {$: 47, a: a};
};
var $author$project$View$viewer = function (model) {
	var _v0 = model.aB;
	if (_v0.$ === 1) {
		var v = _v0.a;
		var now = $elm$core$List$head(
			A2($elm$core$List$drop, v.dn, v.bK));
		var count = $elm$core$List$length(v.bK);
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$id('viewer'),
					A2($elm$html$Html$Attributes$attribute, 'role', 'dialog'),
					A2($elm$html$Html$Attributes$attribute, 'aria-modal', 'true'),
					A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Photos')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('vhead')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('ib'),
									$elm$html$Html$Events$onClick($author$project$Machine$CloseViewer),
									A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Close')
								]),
							_List_fromArray(
								[
									$author$project$View$icon('x')
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('vwho')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$b,
									_List_Nil,
									_List_fromArray(
										[
											$elm$html$Html$text('You, to ' + v.ai)
										])),
									(count > 1) ? A2(
									$elm$html$Html$small,
									_List_Nil,
									_List_fromArray(
										[
											$elm$html$Html$text(
											$elm$core$String$fromInt(v.dn + 1) + (' of ' + $elm$core$String$fromInt(count)))
										])) : $elm$html$Html$text('')
								])),
							function () {
							if (!now.$) {
								var f = now.a;
								return A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('ib'),
											$elm$html$Html$Events$onClick(
											$author$project$Machine$ShareFile(f)),
											A2($elm$html$Html$Attributes$attribute, 'aria-label', 'Share')
										]),
									_List_fromArray(
										[
											$author$project$View$icon('share')
										]));
							} else {
								return A2($elm$html$Html$span, _List_Nil, _List_Nil);
							}
						}()
						])),
					A3(
					$elm$html$Html$Keyed$node,
					'div',
					_List_fromArray(
						[
							$elm$html$Html$Attributes$id('slides'),
							A2(
							$elm$html$Html$Events$on,
							'scroll',
							A3(
								$elm$json$Json$Decode$map2,
								F2(
									function (left, width) {
										return $author$project$Machine$ViewerAt(
											$elm$core$Basics$round(
												left / A2($elm$core$Basics$max, 1, width)));
									}),
								A2(
									$elm$json$Json$Decode$at,
									_List_fromArray(
										['target', 'scrollLeft']),
									$elm$json$Json$Decode$float),
								A2(
									$elm$json$Json$Decode$at,
									_List_fromArray(
										['target', 'clientWidth']),
									$elm$json$Json$Decode$float)))
						]),
					A2(
						$elm$core$List$indexedMap,
						F2(
							function (i, f) {
								return _Utils_Tuple2(
									f.ax.aU,
									A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('slide')
											]),
										_List_fromArray(
											[
												A3(
												$author$project$View$mediaOf,
												model,
												_Utils_eq(i, v.dn) ? 'full' : 'full away',
												f)
											])));
							}),
						v.bK)),
					(count > 1) ? A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('vdots')
						]),
					A2(
						$elm$core$List$indexedMap,
						F2(
							function (i, _v2) {
								return A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$classList(
											_List_fromArray(
												[
													_Utils_Tuple2(
													'on',
													_Utils_eq(i, v.dn))
												])),
											$elm$html$Html$Events$onClick(
											$author$project$Machine$ShowSlide(i)),
											A2(
											$elm$html$Html$Attributes$attribute,
											'aria-label',
											'Show ' + ($elm$core$String$fromInt(i + 1) + (' of ' + $elm$core$String$fromInt(count))))
										]),
									_List_Nil);
							}),
						v.bK)) : $elm$html$Html$text(''),
					($elm$core$String$trim(v.eI) === '') ? $elm$html$Html$text('') : A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('vwords')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(v.eI)
						]))
				]));
	} else {
		return $elm$html$Html$text('');
	}
};
var $author$project$View$view = function (model) {
	return A2(
		$elm$html$Html$div,
		A2(
			$elm$core$List$cons,
			$elm$html$Html$Attributes$class(
				'yl ' + A2(
					$elm$core$String$join,
					' ',
					$author$project$View$moods(model))),
			$author$project$View$dropTarget),
		_List_fromArray(
			[
				$author$project$View$demoBar(model),
				$author$project$View$top(model),
				$author$project$View$banner(model),
				$author$project$View$feed(model),
				$author$project$View$talkingNow(model) ? $elm$html$Html$text('') : $author$project$View$stuckPanel(model),
				$author$project$View$line(model),
				$author$project$View$bottom(model),
				$author$project$View$sheet(model),
				$author$project$View$session(model),
				$author$project$View$viewer(model),
				$author$project$View$dropZone(model)
			]));
};
var $author$project$Main$view = function (model) {
	if (!model.$) {
		var m = model.a;
		return $author$project$View$view(m);
	} else {
		var why = model.a;
		return A2(
			$elm$html$Html$p,
			_List_Nil,
			_List_fromArray(
				[
					$elm$html$Html$text('Yo Lasso couldn\'t start: ' + why)
				]));
	}
};
var $author$project$Main$main = $elm$browser$Browser$element(
	{dT: $author$project$Main$init, ex: $author$project$Main$subscriptions, eC: $author$project$Main$update, eD: $author$project$Main$view});
_Platform_export({'Main':{'init':$author$project$Main$main($elm$json$Json$Decode$value)(0)}});}(this));