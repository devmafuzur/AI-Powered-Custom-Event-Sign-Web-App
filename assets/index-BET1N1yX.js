var Sd = e => {
    throw TypeError(e)
};
var hi = (e, t, n) => t.has(e) || Sd("Cannot " + n);
var k = (e, t, n) => (hi(e, t, "read from private field"), n ? n.call(e) : t.get(e)),
    Z = (e, t, n) => t.has(e) ? Sd("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n),
    U = (e, t, n, o) => (hi(e, t, "write to private field"), o ? o.call(e, n) : t.set(e, n), n),
    Ne = (e, t, n) => (hi(e, t, "access private method"), n);
var ya = (e, t, n, o) => ({
    set _(r) {
        U(e, t, r, n)
    },
    get _() {
        return k(e, t, o)
    }
});

function P2(e, t) {
    for (var n = 0; n < t.length; n++) {
        const o = t[n];
        if (typeof o != "string" && !Array.isArray(o)) {
            for (const r in o)
                if (r !== "default" && !(r in e)) {
                    const a = Object.getOwnPropertyDescriptor(o, r);
                    a && Object.defineProperty(e, r, a.get ? a : {
                        enumerable: !0,
                        get: () => o[r]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
    }))
}(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload")) return;
    for (const r of document.querySelectorAll('link[rel="modulepreload"]')) o(r);
    new MutationObserver(r => {
        for (const a of r)
            if (a.type === "childList")
                for (const s of a.addedNodes) s.tagName === "LINK" && s.rel === "modulepreload" && o(s)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function n(r) {
        const a = {};
        return r.integrity && (a.integrity = r.integrity), r.referrerPolicy && (a.referrerPolicy = r.referrerPolicy), r.crossOrigin === "use-credentials" ? a.credentials = "include" : r.crossOrigin === "anonymous" ? a.credentials = "omit" : a.credentials = "same-origin", a
    }

    function o(r) {
        if (r.ep) return;
        r.ep = !0;
        const a = n(r);
        fetch(r.href, a)
    }
})();

function Np(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var kp = {
        exports: {}
    },
    Ms = {},
    bp = {
        exports: {}
    },
    Y = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var la = Symbol.for("react.element"),
    A2 = Symbol.for("react.portal"),
    T2 = Symbol.for("react.fragment"),
    D2 = Symbol.for("react.strict_mode"),
    R2 = Symbol.for("react.profiler"),
    j2 = Symbol.for("react.provider"),
    O2 = Symbol.for("react.context"),
    _2 = Symbol.for("react.forward_ref"),
    M2 = Symbol.for("react.suspense"),
    L2 = Symbol.for("react.memo"),
    B2 = Symbol.for("react.lazy"),
    Id = Symbol.iterator;

function F2(e) {
    return e === null || typeof e != "object" ? null : (e = Id && e[Id] || e["@@iterator"], typeof e == "function" ? e : null)
}
var Pp = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    },
    Ap = Object.assign,
    Tp = {};

function ir(e, t, n) {
    this.props = e, this.context = t, this.refs = Tp, this.updater = n || Pp
}
ir.prototype.isReactComponent = {};
ir.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
};
ir.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
};

function Dp() {}
Dp.prototype = ir.prototype;

function oc(e, t, n) {
    this.props = e, this.context = t, this.refs = Tp, this.updater = n || Pp
}
var rc = oc.prototype = new Dp;
rc.constructor = oc;
Ap(rc, ir.prototype);
rc.isPureReactComponent = !0;
var Ed = Array.isArray,
    Rp = Object.prototype.hasOwnProperty,
    ac = {
        current: null
    },
    jp = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };

function Op(e, t, n) {
    var o, r = {},
        a = null,
        s = null;
    if (t != null)
        for (o in t.ref !== void 0 && (s = t.ref), t.key !== void 0 && (a = "" + t.key), t) Rp.call(t, o) && !jp.hasOwnProperty(o) && (r[o] = t[o]);
    var i = arguments.length - 2;
    if (i === 1) r.children = n;
    else if (1 < i) {
        for (var l = Array(i), c = 0; c < i; c++) l[c] = arguments[c + 2];
        r.children = l
    }
    if (e && e.defaultProps)
        for (o in i = e.defaultProps, i) r[o] === void 0 && (r[o] = i[o]);
    return {
        $$typeof: la,
        type: e,
        key: a,
        ref: s,
        props: r,
        _owner: ac.current
    }
}

function z2(e, t) {
    return {
        $$typeof: la,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}

function sc(e) {
    return typeof e == "object" && e !== null && e.$$typeof === la
}

function $2(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var Nd = /\/+/g;

function xi(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? $2("" + e.key) : t.toString(36)
}

function Ua(e, t, n, o, r) {
    var a = typeof e;
    (a === "undefined" || a === "boolean") && (e = null);
    var s = !1;
    if (e === null) s = !0;
    else switch (a) {
        case "string":
        case "number":
            s = !0;
            break;
        case "object":
            switch (e.$$typeof) {
                case la:
                case A2:
                    s = !0
            }
    }
    if (s) return s = e, r = r(s), e = o === "" ? "." + xi(s, 0) : o, Ed(r) ? (n = "", e != null && (n = e.replace(Nd, "$&/") + "/"), Ua(r, t, n, "", function(c) {
        return c
    })) : r != null && (sc(r) && (r = z2(r, n + (!r.key || s && s.key === r.key ? "" : ("" + r.key).replace(Nd, "$&/") + "/") + e)), t.push(r)), 1;
    if (s = 0, o = o === "" ? "." : o + ":", Ed(e))
        for (var i = 0; i < e.length; i++) {
            a = e[i];
            var l = o + xi(a, i);
            s += Ua(a, t, n, l, r)
        } else if (l = F2(e), typeof l == "function")
            for (e = l.call(e), i = 0; !(a = e.next()).done;) a = a.value, l = o + xi(a, i++), s += Ua(a, t, n, l, r);
        else if (a === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return s
}

function wa(e, t, n) {
    if (e == null) return e;
    var o = [],
        r = 0;
    return Ua(e, o, "", "", function(a) {
        return t.call(n, a, r++)
    }), o
}

function U2(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(), t.then(function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n)
        }, function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n)
        }), e._status === -1 && (e._status = 0, e._result = t)
    }
    if (e._status === 1) return e._result.default;
    throw e._result
}
var Me = {
        current: null
    },
    Va = {
        transition: null
    },
    V2 = {
        ReactCurrentDispatcher: Me,
        ReactCurrentBatchConfig: Va,
        ReactCurrentOwner: ac
    };

function _p() {
    throw Error("act(...) is not supported in production builds of React.")
}
Y.Children = {
    map: wa,
    forEach: function(e, t, n) {
        wa(e, function() {
            t.apply(this, arguments)
        }, n)
    },
    count: function(e) {
        var t = 0;
        return wa(e, function() {
            t++
        }), t
    },
    toArray: function(e) {
        return wa(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!sc(e)) throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
Y.Component = ir;
Y.Fragment = T2;
Y.Profiler = R2;
Y.PureComponent = oc;
Y.StrictMode = D2;
Y.Suspense = M2;
Y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = V2;
Y.act = _p;
Y.cloneElement = function(e, t, n) {
    if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var o = Ap({}, e.props),
        r = e.key,
        a = e.ref,
        s = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (a = t.ref, s = ac.current), t.key !== void 0 && (r = "" + t.key), e.type && e.type.defaultProps) var i = e.type.defaultProps;
        for (l in t) Rp.call(t, l) && !jp.hasOwnProperty(l) && (o[l] = t[l] === void 0 && i !== void 0 ? i[l] : t[l])
    }
    var l = arguments.length - 2;
    if (l === 1) o.children = n;
    else if (1 < l) {
        i = Array(l);
        for (var c = 0; c < l; c++) i[c] = arguments[c + 2];
        o.children = i
    }
    return {
        $$typeof: la,
        type: e.type,
        key: r,
        ref: a,
        props: o,
        _owner: s
    }
};
Y.createContext = function(e) {
    return e = {
        $$typeof: O2,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    }, e.Provider = {
        $$typeof: j2,
        _context: e
    }, e.Consumer = e
};
Y.createElement = Op;
Y.createFactory = function(e) {
    var t = Op.bind(null, e);
    return t.type = e, t
};
Y.createRef = function() {
    return {
        current: null
    }
};
Y.forwardRef = function(e) {
    return {
        $$typeof: _2,
        render: e
    }
};
Y.isValidElement = sc;
Y.lazy = function(e) {
    return {
        $$typeof: B2,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: U2
    }
};
Y.memo = function(e, t) {
    return {
        $$typeof: L2,
        type: e,
        compare: t === void 0 ? null : t
    }
};
Y.startTransition = function(e) {
    var t = Va.transition;
    Va.transition = {};
    try {
        e()
    } finally {
        Va.transition = t
    }
};
Y.unstable_act = _p;
Y.useCallback = function(e, t) {
    return Me.current.useCallback(e, t)
};
Y.useContext = function(e) {
    return Me.current.useContext(e)
};
Y.useDebugValue = function() {};
Y.useDeferredValue = function(e) {
    return Me.current.useDeferredValue(e)
};
Y.useEffect = function(e, t) {
    return Me.current.useEffect(e, t)
};
Y.useId = function() {
    return Me.current.useId()
};
Y.useImperativeHandle = function(e, t, n) {
    return Me.current.useImperativeHandle(e, t, n)
};
Y.useInsertionEffect = function(e, t) {
    return Me.current.useInsertionEffect(e, t)
};
Y.useLayoutEffect = function(e, t) {
    return Me.current.useLayoutEffect(e, t)
};
Y.useMemo = function(e, t) {
    return Me.current.useMemo(e, t)
};
Y.useReducer = function(e, t, n) {
    return Me.current.useReducer(e, t, n)
};
Y.useRef = function(e) {
    return Me.current.useRef(e)
};
Y.useState = function(e) {
    return Me.current.useState(e)
};
Y.useSyncExternalStore = function(e, t, n) {
    return Me.current.useSyncExternalStore(e, t, n)
};
Y.useTransition = function() {
    return Me.current.useTransition()
};
Y.version = "18.3.1";
bp.exports = Y;
var w = bp.exports;
const D = Np(w),
    Mp = P2({
        __proto__: null,
        default: D
    }, [w]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var H2 = w,
    W2 = Symbol.for("react.element"),
    Q2 = Symbol.for("react.fragment"),
    K2 = Object.prototype.hasOwnProperty,
    Y2 = H2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    G2 = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };

function Lp(e, t, n) {
    var o, r = {},
        a = null,
        s = null;
    n !== void 0 && (a = "" + n), t.key !== void 0 && (a = "" + t.key), t.ref !== void 0 && (s = t.ref);
    for (o in t) K2.call(t, o) && !G2.hasOwnProperty(o) && (r[o] = t[o]);
    if (e && e.defaultProps)
        for (o in t = e.defaultProps, t) r[o] === void 0 && (r[o] = t[o]);
    return {
        $$typeof: W2,
        type: e,
        key: a,
        ref: s,
        props: r,
        _owner: Y2.current
    }
}
Ms.Fragment = Q2;
Ms.jsx = Lp;
Ms.jsxs = Lp;
kp.exports = Ms;
var g = kp.exports,
    Bp = {
        exports: {}
    },
    Je = {},
    Fp = {
        exports: {}
    },
    zp = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(b, P) {
        var _ = b.length;
        b.push(P);
        e: for (; 0 < _;) {
            var H = _ - 1 >>> 1,
                B = b[H];
            if (0 < r(B, P)) b[H] = P, b[_] = B, _ = H;
            else break e
        }
    }

    function n(b) {
        return b.length === 0 ? null : b[0]
    }

    function o(b) {
        if (b.length === 0) return null;
        var P = b[0],
            _ = b.pop();
        if (_ !== P) {
            b[0] = _;
            e: for (var H = 0, B = b.length, K = B >>> 1; H < K;) {
                var X = 2 * (H + 1) - 1,
                    me = b[X],
                    Ee = X + 1,
                    J = b[Ee];
                if (0 > r(me, _)) Ee < B && 0 > r(J, me) ? (b[H] = J, b[Ee] = _, H = Ee) : (b[H] = me, b[X] = _, H = X);
                else if (Ee < B && 0 > r(J, _)) b[H] = J, b[Ee] = _, H = Ee;
                else break e
            }
        }
        return P
    }

    function r(b, P) {
        var _ = b.sortIndex - P.sortIndex;
        return _ !== 0 ? _ : b.id - P.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var a = performance;
        e.unstable_now = function() {
            return a.now()
        }
    } else {
        var s = Date,
            i = s.now();
        e.unstable_now = function() {
            return s.now() - i
        }
    }
    var l = [],
        c = [],
        d = 1,
        p = null,
        m = 3,
        u = !1,
        C = !1,
        v = !1,
        y = typeof setTimeout == "function" ? setTimeout : null,
        h = typeof clearTimeout == "function" ? clearTimeout : null,
        f = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);

    function x(b) {
        for (var P = n(c); P !== null;) {
            if (P.callback === null) o(c);
            else if (P.startTime <= b) o(c), P.sortIndex = P.expirationTime, t(l, P);
            else break;
            P = n(c)
        }
    }

    function S(b) {
        if (v = !1, x(b), !C)
            if (n(l) !== null) C = !0, z(I);
            else {
                var P = n(c);
                P !== null && V(S, P.startTime - b)
            }
    }

    function I(b, P) {
        C = !1, v && (v = !1, h(A), A = -1), u = !0;
        var _ = m;
        try {
            for (x(P), p = n(l); p !== null && (!(p.expirationTime > P) || b && !F());) {
                var H = p.callback;
                if (typeof H == "function") {
                    p.callback = null, m = p.priorityLevel;
                    var B = H(p.expirationTime <= P);
                    P = e.unstable_now(), typeof B == "function" ? p.callback = B : p === n(l) && o(l), x(P)
                } else o(l);
                p = n(l)
            }
            if (p !== null) var K = !0;
            else {
                var X = n(c);
                X !== null && V(S, X.startTime - P), K = !1
            }
            return K
        } finally {
            p = null, m = _, u = !1
        }
    }
    var E = !1,
        N = null,
        A = -1,
        j = 5,
        R = -1;

    function F() {
        return !(e.unstable_now() - R < j)
    }

    function L() {
        if (N !== null) {
            var b = e.unstable_now();
            R = b;
            var P = !0;
            try {
                P = N(!0, b)
            } finally {
                P ? Q() : (E = !1, N = null)
            }
        } else E = !1
    }
    var Q;
    if (typeof f == "function") Q = function() {
        f(L)
    };
    else if (typeof MessageChannel < "u") {
        var O = new MessageChannel,
            G = O.port2;
        O.port1.onmessage = L, Q = function() {
            G.postMessage(null)
        }
    } else Q = function() {
        y(L, 0)
    };

    function z(b) {
        N = b, E || (E = !0, Q())
    }

    function V(b, P) {
        A = y(function() {
            b(e.unstable_now())
        }, P)
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(b) {
        b.callback = null
    }, e.unstable_continueExecution = function() {
        C || u || (C = !0, z(I))
    }, e.unstable_forceFrameRate = function(b) {
        0 > b || 125 < b ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : j = 0 < b ? Math.floor(1e3 / b) : 5
    }, e.unstable_getCurrentPriorityLevel = function() {
        return m
    }, e.unstable_getFirstCallbackNode = function() {
        return n(l)
    }, e.unstable_next = function(b) {
        switch (m) {
            case 1:
            case 2:
            case 3:
                var P = 3;
                break;
            default:
                P = m
        }
        var _ = m;
        m = P;
        try {
            return b()
        } finally {
            m = _
        }
    }, e.unstable_pauseExecution = function() {}, e.unstable_requestPaint = function() {}, e.unstable_runWithPriority = function(b, P) {
        switch (b) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                b = 3
        }
        var _ = m;
        m = b;
        try {
            return P()
        } finally {
            m = _
        }
    }, e.unstable_scheduleCallback = function(b, P, _) {
        var H = e.unstable_now();
        switch (typeof _ == "object" && _ !== null ? (_ = _.delay, _ = typeof _ == "number" && 0 < _ ? H + _ : H) : _ = H, b) {
            case 1:
                var B = -1;
                break;
            case 2:
                B = 250;
                break;
            case 5:
                B = 1073741823;
                break;
            case 4:
                B = 1e4;
                break;
            default:
                B = 5e3
        }
        return B = _ + B, b = {
            id: d++,
            callback: P,
            priorityLevel: b,
            startTime: _,
            expirationTime: B,
            sortIndex: -1
        }, _ > H ? (b.sortIndex = _, t(c, b), n(l) === null && b === n(c) && (v ? (h(A), A = -1) : v = !0, V(S, _ - H))) : (b.sortIndex = B, t(l, b), C || u || (C = !0, z(I))), b
    }, e.unstable_shouldYield = F, e.unstable_wrapCallback = function(b) {
        var P = m;
        return function() {
            var _ = m;
            m = P;
            try {
                return b.apply(this, arguments)
            } finally {
                m = _
            }
        }
    }
})(zp);
Fp.exports = zp;
var X2 = Fp.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var q2 = w,
    Ze = X2;

function T(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var $p = new Set,
    Fr = {};

function mo(e, t) {
    Zo(e, t), Zo(e + "Capture", t)
}

function Zo(e, t) {
    for (Fr[e] = t, e = 0; e < t.length; e++) $p.add(t[e])
}
var Kt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
    Gi = Object.prototype.hasOwnProperty,
    Z2 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    kd = {},
    bd = {};

function J2(e) {
    return Gi.call(bd, e) ? !0 : Gi.call(kd, e) ? !1 : Z2.test(e) ? bd[e] = !0 : (kd[e] = !0, !1)
}

function ex(e, t, n, o) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
        case "function":
        case "symbol":
            return !0;
        case "boolean":
            return o ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
        default:
            return !1
    }
}

function tx(e, t, n, o) {
    if (t === null || typeof t > "u" || ex(e, t, n, o)) return !0;
    if (o) return !1;
    if (n !== null) switch (n.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
    }
    return !1
}

function Le(e, t, n, o, r, a, s) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = o, this.attributeNamespace = r, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = a, this.removeEmptyString = s
}
var Ie = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    Ie[e] = new Le(e, 0, !1, e, null, !1, !1)
});
[
    ["acceptCharset", "accept-charset"],
    ["className", "class"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"]
].forEach(function(e) {
    var t = e[0];
    Ie[t] = new Le(t, 1, !1, e[1], null, !1, !1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    Ie[e] = new Le(e, 2, !1, e.toLowerCase(), null, !1, !1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    Ie[e] = new Le(e, 2, !1, e, null, !1, !1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    Ie[e] = new Le(e, 3, !1, e.toLowerCase(), null, !1, !1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    Ie[e] = new Le(e, 3, !0, e, null, !1, !1)
});
["capture", "download"].forEach(function(e) {
    Ie[e] = new Le(e, 4, !1, e, null, !1, !1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    Ie[e] = new Le(e, 6, !1, e, null, !1, !1)
});
["rowSpan", "start"].forEach(function(e) {
    Ie[e] = new Le(e, 5, !1, e.toLowerCase(), null, !1, !1)
});
var ic = /[\-:]([a-z])/g;

function lc(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(ic, lc);
    Ie[t] = new Le(t, 1, !1, e, null, !1, !1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(ic, lc);
    Ie[t] = new Le(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(ic, lc);
    Ie[t] = new Le(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    Ie[e] = new Le(e, 1, !1, e.toLowerCase(), null, !1, !1)
});
Ie.xlinkHref = new Le("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
    Ie[e] = new Le(e, 1, !1, e.toLowerCase(), null, !0, !0)
});

function cc(e, t, n, o) {
    var r = Ie.hasOwnProperty(t) ? Ie[t] : null;
    (r !== null ? r.type !== 0 : o || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (tx(t, n, r, o) && (n = null), o || r === null ? J2(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : r.mustUseProperty ? e[r.propertyName] = n === null ? r.type === 3 ? !1 : "" : n : (t = r.attributeName, o = r.attributeNamespace, n === null ? e.removeAttribute(t) : (r = r.type, n = r === 3 || r === 4 && n === !0 ? "" : "" + n, o ? e.setAttributeNS(o, t, n) : e.setAttribute(t, n))))
}
var Jt = q2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    Ca = Symbol.for("react.element"),
    Io = Symbol.for("react.portal"),
    Eo = Symbol.for("react.fragment"),
    dc = Symbol.for("react.strict_mode"),
    Xi = Symbol.for("react.profiler"),
    Up = Symbol.for("react.provider"),
    Vp = Symbol.for("react.context"),
    uc = Symbol.for("react.forward_ref"),
    qi = Symbol.for("react.suspense"),
    Zi = Symbol.for("react.suspense_list"),
    pc = Symbol.for("react.memo"),
    pn = Symbol.for("react.lazy"),
    Hp = Symbol.for("react.offscreen"),
    Pd = Symbol.iterator;

function hr(e) {
    return e === null || typeof e != "object" ? null : (e = Pd && e[Pd] || e["@@iterator"], typeof e == "function" ? e : null)
}
var de = Object.assign,
    vi;

function Nr(e) {
    if (vi === void 0) try {
        throw Error()
    } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        vi = t && t[1] || ""
    }
    return `
` + vi + e
}
var gi = !1;

function yi(e, t) {
    if (!e || gi) return "";
    gi = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                    throw Error()
                }, Object.defineProperty(t.prototype, "props", {
                    set: function() {
                        throw Error()
                    }
                }), typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (c) {
                    var o = c
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (c) {
                    o = c
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (c) {
                o = c
            }
            e()
        }
    } catch (c) {
        if (c && o && typeof c.stack == "string") {
            for (var r = c.stack.split(`
`), a = o.stack.split(`
`), s = r.length - 1, i = a.length - 1; 1 <= s && 0 <= i && r[s] !== a[i];) i--;
            for (; 1 <= s && 0 <= i; s--, i--)
                if (r[s] !== a[i]) {
                    if (s !== 1 || i !== 1)
                        do
                            if (s--, i--, 0 > i || r[s] !== a[i]) {
                                var l = `
` + r[s].replace(" at new ", " at ");
                                return e.displayName && l.includes("<anonymous>") && (l = l.replace("<anonymous>", e.displayName)), l
                            }
                    while (1 <= s && 0 <= i);
                    break
                }
        }
    } finally {
        gi = !1, Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? Nr(e) : ""
}

function nx(e) {
    switch (e.tag) {
        case 5:
            return Nr(e.type);
        case 16:
            return Nr("Lazy");
        case 13:
            return Nr("Suspense");
        case 19:
            return Nr("SuspenseList");
        case 0:
        case 2:
        case 15:
            return e = yi(e.type, !1), e;
        case 11:
            return e = yi(e.type.render, !1), e;
        case 1:
            return e = yi(e.type, !0), e;
        default:
            return ""
    }
}

function Ji(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
        case Eo:
            return "Fragment";
        case Io:
            return "Portal";
        case Xi:
            return "Profiler";
        case dc:
            return "StrictMode";
        case qi:
            return "Suspense";
        case Zi:
            return "SuspenseList"
    }
    if (typeof e == "object") switch (e.$$typeof) {
        case Vp:
            return (e.displayName || "Context") + ".Consumer";
        case Up:
            return (e._context.displayName || "Context") + ".Provider";
        case uc:
            var t = e.render;
            return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case pc:
            return t = e.displayName || null, t !== null ? t : Ji(e.type) || "Memo";
        case pn:
            t = e._payload, e = e._init;
            try {
                return Ji(e(t))
            } catch {}
    }
    return null
}

function ox(e) {
    var t = e.type;
    switch (e.tag) {
        case 24:
            return "Cache";
        case 9:
            return (t.displayName || "Context") + ".Consumer";
        case 10:
            return (t._context.displayName || "Context") + ".Provider";
        case 18:
            return "DehydratedFragment";
        case 11:
            return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
        case 7:
            return "Fragment";
        case 5:
            return t;
        case 4:
            return "Portal";
        case 3:
            return "Root";
        case 6:
            return "Text";
        case 16:
            return Ji(t);
        case 8:
            return t === dc ? "StrictMode" : "Mode";
        case 22:
            return "Offscreen";
        case 12:
            return "Profiler";
        case 21:
            return "Scope";
        case 13:
            return "Suspense";
        case 19:
            return "SuspenseList";
        case 25:
            return "TracingMarker";
        case 1:
        case 0:
        case 17:
        case 2:
        case 14:
        case 15:
            if (typeof t == "function") return t.displayName || t.name || null;
            if (typeof t == "string") return t
    }
    return null
}

function Rn(e) {
    switch (typeof e) {
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return e;
        case "object":
            return e;
        default:
            return ""
    }
}

function Wp(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}

function rx(e) {
    var t = Wp(e) ? "checked" : "value",
        n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
        o = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var r = n.get,
            a = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return r.call(this)
            },
            set: function(s) {
                o = "" + s, a.call(this, s)
            }
        }), Object.defineProperty(e, t, {
            enumerable: n.enumerable
        }), {
            getValue: function() {
                return o
            },
            setValue: function(s) {
                o = "" + s
            },
            stopTracking: function() {
                e._valueTracker = null, delete e[t]
            }
        }
    }
}

function Sa(e) {
    e._valueTracker || (e._valueTracker = rx(e))
}

function Qp(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
        o = "";
    return e && (o = Wp(e) ? e.checked ? "true" : "false" : e.value), e = o, e !== n ? (t.setValue(e), !0) : !1
}

function rs(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}

function el(e, t) {
    var n = t.checked;
    return de({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ? ? e._wrapperState.initialChecked
    })
}

function Ad(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue,
        o = t.checked != null ? t.checked : t.defaultChecked;
    n = Rn(t.value != null ? t.value : n), e._wrapperState = {
        initialChecked: o,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}

function Kp(e, t) {
    t = t.checked, t != null && cc(e, "checked", t, !1)
}

function tl(e, t) {
    Kp(e, t);
    var n = Rn(t.value),
        o = t.type;
    if (n != null) o === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (o === "submit" || o === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? nl(e, t.type, n) : t.hasOwnProperty("defaultValue") && nl(e, t.type, Rn(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}

function Td(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var o = t.type;
        if (!(o !== "submit" && o !== "reset" || t.value !== void 0 && t.value !== null)) return;
        t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n)
}

function nl(e, t, n) {
    (t !== "number" || rs(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var kr = Array.isArray;

function _o(e, t, n, o) {
    if (e = e.options, t) {
        t = {};
        for (var r = 0; r < n.length; r++) t["$" + n[r]] = !0;
        for (n = 0; n < e.length; n++) r = t.hasOwnProperty("$" + e[n].value), e[n].selected !== r && (e[n].selected = r), r && o && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + Rn(n), t = null, r = 0; r < e.length; r++) {
            if (e[r].value === n) {
                e[r].selected = !0, o && (e[r].defaultSelected = !0);
                return
            }
            t !== null || e[r].disabled || (t = e[r])
        }
        t !== null && (t.selected = !0)
    }
}

function ol(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(T(91));
    return de({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}

function Dd(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children, t = t.defaultValue, n != null) {
            if (t != null) throw Error(T(92));
            if (kr(n)) {
                if (1 < n.length) throw Error(T(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""), n = t
    }
    e._wrapperState = {
        initialValue: Rn(n)
    }
}

function Yp(e, t) {
    var n = Rn(t.value),
        o = Rn(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), o != null && (e.defaultValue = "" + o)
}

function Rd(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}

function Gp(e) {
    switch (e) {
        case "svg":
            return "http://www.w3.org/2000/svg";
        case "math":
            return "http://www.w3.org/1998/Math/MathML";
        default:
            return "http://www.w3.org/1999/xhtml"
    }
}

function rl(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Gp(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var Ia, Xp = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, o, r) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, n, o, r)
        })
    } : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
        for (Ia = Ia || document.createElement("div"), Ia.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Ia.firstChild; e.firstChild;) e.removeChild(e.firstChild);
        for (; t.firstChild;) e.appendChild(t.firstChild)
    }
});

function zr(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var Ar = {
        animationIterationCount: !0,
        aspectRatio: !0,
        borderImageOutset: !0,
        borderImageSlice: !0,
        borderImageWidth: !0,
        boxFlex: !0,
        boxFlexGroup: !0,
        boxOrdinalGroup: !0,
        columnCount: !0,
        columns: !0,
        flex: !0,
        flexGrow: !0,
        flexPositive: !0,
        flexShrink: !0,
        flexNegative: !0,
        flexOrder: !0,
        gridArea: !0,
        gridRow: !0,
        gridRowEnd: !0,
        gridRowSpan: !0,
        gridRowStart: !0,
        gridColumn: !0,
        gridColumnEnd: !0,
        gridColumnSpan: !0,
        gridColumnStart: !0,
        fontWeight: !0,
        lineClamp: !0,
        lineHeight: !0,
        opacity: !0,
        order: !0,
        orphans: !0,
        tabSize: !0,
        widows: !0,
        zIndex: !0,
        zoom: !0,
        fillOpacity: !0,
        floodOpacity: !0,
        stopOpacity: !0,
        strokeDasharray: !0,
        strokeDashoffset: !0,
        strokeMiterlimit: !0,
        strokeOpacity: !0,
        strokeWidth: !0
    },
    ax = ["Webkit", "ms", "Moz", "O"];
Object.keys(Ar).forEach(function(e) {
    ax.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1), Ar[t] = Ar[e]
    })
});

function qp(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Ar.hasOwnProperty(e) && Ar[e] ? ("" + t).trim() : t + "px"
}

function Zp(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var o = n.indexOf("--") === 0,
                r = qp(n, t[n], o);
            n === "float" && (n = "cssFloat"), o ? e.setProperty(n, r) : e[n] = r
        }
}
var sx = de({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});

function al(e, t) {
    if (t) {
        if (sx[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(T(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null) throw Error(T(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(T(61))
        }
        if (t.style != null && typeof t.style != "object") throw Error(T(62))
    }
}

function sl(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
            return !1;
        default:
            return !0
    }
}
var il = null;

function fc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e
}
var ll = null,
    Mo = null,
    Lo = null;

function jd(e) {
    if (e = ua(e)) {
        if (typeof ll != "function") throw Error(T(280));
        var t = e.stateNode;
        t && (t = $s(t), ll(e.stateNode, e.type, t))
    }
}

function Jp(e) {
    Mo ? Lo ? Lo.push(e) : Lo = [e] : Mo = e
}

function ef() {
    if (Mo) {
        var e = Mo,
            t = Lo;
        if (Lo = Mo = null, jd(e), t)
            for (e = 0; e < t.length; e++) jd(t[e])
    }
}

function tf(e, t) {
    return e(t)
}

function nf() {}
var wi = !1;

function of (e, t, n) {
    if (wi) return e(t, n);
    wi = !0;
    try {
        return tf(e, t, n)
    } finally {
        wi = !1, (Mo !== null || Lo !== null) && (nf(), ef())
    }
}

function $r(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var o = $s(n);
    if (o === null) return null;
    n = o[t];
    e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
            (o = !o.disabled) || (e = e.type, o = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !o;
            break e;
        default:
            e = !1
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(T(231, t, typeof n));
    return n
}
var cl = !1;
if (Kt) try {
    var xr = {};
    Object.defineProperty(xr, "passive", {
        get: function() {
            cl = !0
        }
    }), window.addEventListener("test", xr, xr), window.removeEventListener("test", xr, xr)
} catch {
    cl = !1
}

function ix(e, t, n, o, r, a, s, i, l) {
    var c = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, c)
    } catch (d) {
        this.onError(d)
    }
}
var Tr = !1,
    as = null,
    ss = !1,
    dl = null,
    lx = {
        onError: function(e) {
            Tr = !0, as = e
        }
    };

function cx(e, t, n, o, r, a, s, i, l) {
    Tr = !1, as = null, ix.apply(lx, arguments)
}

function dx(e, t, n, o, r, a, s, i, l) {
    if (cx.apply(this, arguments), Tr) {
        if (Tr) {
            var c = as;
            Tr = !1, as = null
        } else throw Error(T(198));
        ss || (ss = !0, dl = c)
    }
}

function ho(e) {
    var t = e,
        n = e;
    if (e.alternate)
        for (; t.return;) t = t.return;
    else {
        e = t;
        do t = e, t.flags & 4098 && (n = t.return), e = t.return; while (e)
    }
    return t.tag === 3 ? n : null
}

function rf(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated
    }
    return null
}

function Od(e) {
    if (ho(e) !== e) throw Error(T(188))
}

function ux(e) {
    var t = e.alternate;
    if (!t) {
        if (t = ho(e), t === null) throw Error(T(188));
        return t !== e ? null : e
    }
    for (var n = e, o = t;;) {
        var r = n.return;
        if (r === null) break;
        var a = r.alternate;
        if (a === null) {
            if (o = r.return, o !== null) {
                n = o;
                continue
            }
            break
        }
        if (r.child === a.child) {
            for (a = r.child; a;) {
                if (a === n) return Od(r), e;
                if (a === o) return Od(r), t;
                a = a.sibling
            }
            throw Error(T(188))
        }
        if (n.return !== o.return) n = r, o = a;
        else {
            for (var s = !1, i = r.child; i;) {
                if (i === n) {
                    s = !0, n = r, o = a;
                    break
                }
                if (i === o) {
                    s = !0, o = r, n = a;
                    break
                }
                i = i.sibling
            }
            if (!s) {
                for (i = a.child; i;) {
                    if (i === n) {
                        s = !0, n = a, o = r;
                        break
                    }
                    if (i === o) {
                        s = !0, o = a, n = r;
                        break
                    }
                    i = i.sibling
                }
                if (!s) throw Error(T(189))
            }
        }
        if (n.alternate !== o) throw Error(T(190))
    }
    if (n.tag !== 3) throw Error(T(188));
    return n.stateNode.current === n ? e : t
}

function af(e) {
    return e = ux(e), e !== null ? sf(e) : null
}

function sf(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null;) {
        var t = sf(e);
        if (t !== null) return t;
        e = e.sibling
    }
    return null
}
var lf = Ze.unstable_scheduleCallback,
    _d = Ze.unstable_cancelCallback,
    px = Ze.unstable_shouldYield,
    fx = Ze.unstable_requestPaint,
    fe = Ze.unstable_now,
    mx = Ze.unstable_getCurrentPriorityLevel,
    mc = Ze.unstable_ImmediatePriority,
    cf = Ze.unstable_UserBlockingPriority,
    is = Ze.unstable_NormalPriority,
    hx = Ze.unstable_LowPriority,
    df = Ze.unstable_IdlePriority,
    Ls = null,
    jt = null;

function xx(e) {
    if (jt && typeof jt.onCommitFiberRoot == "function") try {
        jt.onCommitFiberRoot(Ls, e, void 0, (e.current.flags & 128) === 128)
    } catch {}
}
var wt = Math.clz32 ? Math.clz32 : yx,
    vx = Math.log,
    gx = Math.LN2;

function yx(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (vx(e) / gx | 0) | 0
}
var Ea = 64,
    Na = 4194304;

function br(e) {
    switch (e & -e) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 4:
            return 4;
        case 8:
            return 8;
        case 16:
            return 16;
        case 32:
            return 32;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return e & 4194240;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return e & 130023424;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 1073741824;
        default:
            return e
    }
}

function ls(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var o = 0,
        r = e.suspendedLanes,
        a = e.pingedLanes,
        s = n & 268435455;
    if (s !== 0) {
        var i = s & ~r;
        i !== 0 ? o = br(i) : (a &= s, a !== 0 && (o = br(a)))
    } else s = n & ~r, s !== 0 ? o = br(s) : a !== 0 && (o = br(a));
    if (o === 0) return 0;
    if (t !== 0 && t !== o && !(t & r) && (r = o & -o, a = t & -t, r >= a || r === 16 && (a & 4194240) !== 0)) return t;
    if (o & 4 && (o |= n & 16), t = e.entangledLanes, t !== 0)
        for (e = e.entanglements, t &= o; 0 < t;) n = 31 - wt(t), r = 1 << n, o |= e[n], t &= ~r;
    return o
}

function wx(e, t) {
    switch (e) {
        case 1:
        case 2:
        case 4:
            return t + 250;
        case 8:
        case 16:
        case 32:
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return -1;
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
    }
}

function Cx(e, t) {
    for (var n = e.suspendedLanes, o = e.pingedLanes, r = e.expirationTimes, a = e.pendingLanes; 0 < a;) {
        var s = 31 - wt(a),
            i = 1 << s,
            l = r[s];
        l === -1 ? (!(i & n) || i & o) && (r[s] = wx(i, t)) : l <= t && (e.expiredLanes |= i), a &= ~i
    }
}

function ul(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}

function uf() {
    var e = Ea;
    return Ea <<= 1, !(Ea & 4194240) && (Ea = 64), e
}

function Ci(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t
}

function ca(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - wt(t), e[t] = n
}

function Sx(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var o = e.eventTimes;
    for (e = e.expirationTimes; 0 < n;) {
        var r = 31 - wt(n),
            a = 1 << r;
        t[r] = 0, o[r] = -1, e[r] = -1, n &= ~a
    }
}

function hc(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n;) {
        var o = 31 - wt(n),
            r = 1 << o;
        r & t | e[o] & t && (e[o] |= t), n &= ~r
    }
}
var ee = 0;

function pf(e) {
    return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var ff, xc, mf, hf, xf, pl = !1,
    ka = [],
    En = null,
    Nn = null,
    kn = null,
    Ur = new Map,
    Vr = new Map,
    mn = [],
    Ix = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");

function Md(e, t) {
    switch (e) {
        case "focusin":
        case "focusout":
            En = null;
            break;
        case "dragenter":
        case "dragleave":
            Nn = null;
            break;
        case "mouseover":
        case "mouseout":
            kn = null;
            break;
        case "pointerover":
        case "pointerout":
            Ur.delete(t.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            Vr.delete(t.pointerId)
    }
}

function vr(e, t, n, o, r, a) {
    return e === null || e.nativeEvent !== a ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: o,
        nativeEvent: a,
        targetContainers: [r]
    }, t !== null && (t = ua(t), t !== null && xc(t)), e) : (e.eventSystemFlags |= o, t = e.targetContainers, r !== null && t.indexOf(r) === -1 && t.push(r), e)
}

function Ex(e, t, n, o, r) {
    switch (t) {
        case "focusin":
            return En = vr(En, e, t, n, o, r), !0;
        case "dragenter":
            return Nn = vr(Nn, e, t, n, o, r), !0;
        case "mouseover":
            return kn = vr(kn, e, t, n, o, r), !0;
        case "pointerover":
            var a = r.pointerId;
            return Ur.set(a, vr(Ur.get(a) || null, e, t, n, o, r)), !0;
        case "gotpointercapture":
            return a = r.pointerId, Vr.set(a, vr(Vr.get(a) || null, e, t, n, o, r)), !0
    }
    return !1
}

function vf(e) {
    var t = Xn(e.target);
    if (t !== null) {
        var n = ho(t);
        if (n !== null) {
            if (t = n.tag, t === 13) {
                if (t = rf(n), t !== null) {
                    e.blockedOn = t, xf(e.priority, function() {
                        mf(n)
                    });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}

function Ha(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
        var n = fl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var o = new n.constructor(n.type, n);
            il = o, n.target.dispatchEvent(o), il = null
        } else return t = ua(n), t !== null && xc(t), e.blockedOn = n, !1;
        t.shift()
    }
    return !0
}

function Ld(e, t, n) {
    Ha(e) && n.delete(t)
}

function Nx() {
    pl = !1, En !== null && Ha(En) && (En = null), Nn !== null && Ha(Nn) && (Nn = null), kn !== null && Ha(kn) && (kn = null), Ur.forEach(Ld), Vr.forEach(Ld)
}

function gr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, pl || (pl = !0, Ze.unstable_scheduleCallback(Ze.unstable_NormalPriority, Nx)))
}

function Hr(e) {
    function t(r) {
        return gr(r, e)
    }
    if (0 < ka.length) {
        gr(ka[0], e);
        for (var n = 1; n < ka.length; n++) {
            var o = ka[n];
            o.blockedOn === e && (o.blockedOn = null)
        }
    }
    for (En !== null && gr(En, e), Nn !== null && gr(Nn, e), kn !== null && gr(kn, e), Ur.forEach(t), Vr.forEach(t), n = 0; n < mn.length; n++) o = mn[n], o.blockedOn === e && (o.blockedOn = null);
    for (; 0 < mn.length && (n = mn[0], n.blockedOn === null);) vf(n), n.blockedOn === null && mn.shift()
}
var Bo = Jt.ReactCurrentBatchConfig,
    cs = !0;

function kx(e, t, n, o) {
    var r = ee,
        a = Bo.transition;
    Bo.transition = null;
    try {
        ee = 1, vc(e, t, n, o)
    } finally {
        ee = r, Bo.transition = a
    }
}

function bx(e, t, n, o) {
    var r = ee,
        a = Bo.transition;
    Bo.transition = null;
    try {
        ee = 4, vc(e, t, n, o)
    } finally {
        ee = r, Bo.transition = a
    }
}

function vc(e, t, n, o) {
    if (cs) {
        var r = fl(e, t, n, o);
        if (r === null) Di(e, t, o, ds, n), Md(e, o);
        else if (Ex(r, e, t, n, o)) o.stopPropagation();
        else if (Md(e, o), t & 4 && -1 < Ix.indexOf(e)) {
            for (; r !== null;) {
                var a = ua(r);
                if (a !== null && ff(a), a = fl(e, t, n, o), a === null && Di(e, t, o, ds, n), a === r) break;
                r = a
            }
            r !== null && o.stopPropagation()
        } else Di(e, t, o, null, n)
    }
}
var ds = null;

function fl(e, t, n, o) {
    if (ds = null, e = fc(o), e = Xn(e), e !== null)
        if (t = ho(e), t === null) e = null;
        else if (n = t.tag, n === 13) {
        if (e = rf(t), e !== null) return e;
        e = null
    } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null
    } else t !== e && (e = null);
    return ds = e, null
}

function gf(e) {
    switch (e) {
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
            return 1;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "toggle":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
            return 4;
        case "message":
            switch (mx()) {
                case mc:
                    return 1;
                case cf:
                    return 4;
                case is:
                case hx:
                    return 16;
                case df:
                    return 536870912;
                default:
                    return 16
            }
        default:
            return 16
    }
}
var Cn = null,
    gc = null,
    Wa = null;

function yf() {
    if (Wa) return Wa;
    var e, t = gc,
        n = t.length,
        o, r = "value" in Cn ? Cn.value : Cn.textContent,
        a = r.length;
    for (e = 0; e < n && t[e] === r[e]; e++);
    var s = n - e;
    for (o = 1; o <= s && t[n - o] === r[a - o]; o++);
    return Wa = r.slice(e, 1 < o ? 1 - o : void 0)
}

function Qa(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0
}

function ba() {
    return !0
}

function Bd() {
    return !1
}

function et(e) {
    function t(n, o, r, a, s) {
        this._reactName = n, this._targetInst = r, this.type = o, this.nativeEvent = a, this.target = s, this.currentTarget = null;
        for (var i in e) e.hasOwnProperty(i) && (n = e[i], this[i] = n ? n(a) : a[i]);
        return this.isDefaultPrevented = (a.defaultPrevented != null ? a.defaultPrevented : a.returnValue === !1) ? ba : Bd, this.isPropagationStopped = Bd, this
    }
    return de(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ba)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ba)
        },
        persist: function() {},
        isPersistent: ba
    }), t
}
var lr = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
            return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    },
    yc = et(lr),
    da = de({}, lr, {
        view: 0,
        detail: 0
    }),
    Px = et(da),
    Si, Ii, yr, Bs = de({}, da, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: wc,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
            return "movementX" in e ? e.movementX : (e !== yr && (yr && e.type === "mousemove" ? (Si = e.screenX - yr.screenX, Ii = e.screenY - yr.screenY) : Ii = Si = 0, yr = e), Si)
        },
        movementY: function(e) {
            return "movementY" in e ? e.movementY : Ii
        }
    }),
    Fd = et(Bs),
    Ax = de({}, Bs, {
        dataTransfer: 0
    }),
    Tx = et(Ax),
    Dx = de({}, da, {
        relatedTarget: 0
    }),
    Ei = et(Dx),
    Rx = de({}, lr, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }),
    jx = et(Rx),
    Ox = de({}, lr, {
        clipboardData: function(e) {
            return "clipboardData" in e ? e.clipboardData : window.clipboardData
        }
    }),
    _x = et(Ox),
    Mx = de({}, lr, {
        data: 0
    }),
    zd = et(Mx),
    Lx = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
    },
    Bx = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
    },
    Fx = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };

function zx(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Fx[e]) ? !!t[e] : !1
}

function wc() {
    return zx
}
var $x = de({}, da, {
        key: function(e) {
            if (e.key) {
                var t = Lx[e.key] || e.key;
                if (t !== "Unidentified") return t
            }
            return e.type === "keypress" ? (e = Qa(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Bx[e.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: wc,
        charCode: function(e) {
            return e.type === "keypress" ? Qa(e) : 0
        },
        keyCode: function(e) {
            return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        },
        which: function(e) {
            return e.type === "keypress" ? Qa(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        }
    }),
    Ux = et($x),
    Vx = de({}, Bs, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    }),
    $d = et(Vx),
    Hx = de({}, da, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: wc
    }),
    Wx = et(Hx),
    Qx = de({}, lr, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }),
    Kx = et(Qx),
    Yx = de({}, Bs, {
        deltaX: function(e) {
            return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
            return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    }),
    Gx = et(Yx),
    Xx = [9, 13, 27, 32],
    Cc = Kt && "CompositionEvent" in window,
    Dr = null;
Kt && "documentMode" in document && (Dr = document.documentMode);
var qx = Kt && "TextEvent" in window && !Dr,
    wf = Kt && (!Cc || Dr && 8 < Dr && 11 >= Dr),
    Ud = " ",
    Vd = !1;

function Cf(e, t) {
    switch (e) {
        case "keyup":
            return Xx.indexOf(t.keyCode) !== -1;
        case "keydown":
            return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
    }
}

function Sf(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null
}
var No = !1;

function Zx(e, t) {
    switch (e) {
        case "compositionend":
            return Sf(t);
        case "keypress":
            return t.which !== 32 ? null : (Vd = !0, Ud);
        case "textInput":
            return e = t.data, e === Ud && Vd ? null : e;
        default:
            return null
    }
}

function Jx(e, t) {
    if (No) return e === "compositionend" || !Cc && Cf(e, t) ? (e = yf(), Wa = gc = Cn = null, No = !1, e) : null;
    switch (e) {
        case "paste":
            return null;
        case "keypress":
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length) return t.char;
                if (t.which) return String.fromCharCode(t.which)
            }
            return null;
        case "compositionend":
            return wf && t.locale !== "ko" ? null : t.data;
        default:
            return null
    }
}
var ev = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
};

function Hd(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ev[e.type] : t === "textarea"
}

function If(e, t, n, o) {
    Jp(o), t = us(t, "onChange"), 0 < t.length && (n = new yc("onChange", "change", null, n, o), e.push({
        event: n,
        listeners: t
    }))
}
var Rr = null,
    Wr = null;

function tv(e) {
    Of(e, 0)
}

function Fs(e) {
    var t = Po(e);
    if (Qp(t)) return e
}

function nv(e, t) {
    if (e === "change") return t
}
var Ef = !1;
if (Kt) {
    var Ni;
    if (Kt) {
        var ki = "oninput" in document;
        if (!ki) {
            var Wd = document.createElement("div");
            Wd.setAttribute("oninput", "return;"), ki = typeof Wd.oninput == "function"
        }
        Ni = ki
    } else Ni = !1;
    Ef = Ni && (!document.documentMode || 9 < document.documentMode)
}

function Qd() {
    Rr && (Rr.detachEvent("onpropertychange", Nf), Wr = Rr = null)
}

function Nf(e) {
    if (e.propertyName === "value" && Fs(Wr)) {
        var t = [];
        If(t, Wr, e, fc(e)), of (tv, t)
    }
}

function ov(e, t, n) {
    e === "focusin" ? (Qd(), Rr = t, Wr = n, Rr.attachEvent("onpropertychange", Nf)) : e === "focusout" && Qd()
}

function rv(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Fs(Wr)
}

function av(e, t) {
    if (e === "click") return Fs(t)
}

function sv(e, t) {
    if (e === "input" || e === "change") return Fs(t)
}

function iv(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var St = typeof Object.is == "function" ? Object.is : iv;

function Qr(e, t) {
    if (St(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e),
        o = Object.keys(t);
    if (n.length !== o.length) return !1;
    for (o = 0; o < n.length; o++) {
        var r = n[o];
        if (!Gi.call(t, r) || !St(e[r], t[r])) return !1
    }
    return !0
}

function Kd(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e
}

function Yd(e, t) {
    var n = Kd(e);
    e = 0;
    for (var o; n;) {
        if (n.nodeType === 3) {
            if (o = e + n.textContent.length, e <= t && o >= t) return {
                node: n,
                offset: t - e
            };
            e = o
        }
        e: {
            for (; n;) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = Kd(n)
    }
}

function kf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? kf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}

function bf() {
    for (var e = window, t = rs(); t instanceof e.HTMLIFrameElement;) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n) e = t.contentWindow;
        else break;
        t = rs(e.document)
    }
    return t
}

function Sc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}

function lv(e) {
    var t = bf(),
        n = e.focusedElem,
        o = e.selectionRange;
    if (t !== n && n && n.ownerDocument && kf(n.ownerDocument.documentElement, n)) {
        if (o !== null && Sc(n)) {
            if (t = o.start, e = o.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
                e = e.getSelection();
                var r = n.textContent.length,
                    a = Math.min(o.start, r);
                o = o.end === void 0 ? a : Math.min(o.end, r), !e.extend && a > o && (r = o, o = a, a = r), r = Yd(n, a);
                var s = Yd(n, o);
                r && s && (e.rangeCount !== 1 || e.anchorNode !== r.node || e.anchorOffset !== r.offset || e.focusNode !== s.node || e.focusOffset !== s.offset) && (t = t.createRange(), t.setStart(r.node, r.offset), e.removeAllRanges(), a > o ? (e.addRange(t), e.extend(s.node, s.offset)) : (t.setEnd(s.node, s.offset), e.addRange(t)))
            }
        }
        for (t = [], e = n; e = e.parentNode;) e.nodeType === 1 && t.push({
            element: e,
            left: e.scrollLeft,
            top: e.scrollTop
        });
        for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top
    }
}
var cv = Kt && "documentMode" in document && 11 >= document.documentMode,
    ko = null,
    ml = null,
    jr = null,
    hl = !1;

function Gd(e, t, n) {
    var o = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    hl || ko == null || ko !== rs(o) || (o = ko, "selectionStart" in o && Sc(o) ? o = {
        start: o.selectionStart,
        end: o.selectionEnd
    } : (o = (o.ownerDocument && o.ownerDocument.defaultView || window).getSelection(), o = {
        anchorNode: o.anchorNode,
        anchorOffset: o.anchorOffset,
        focusNode: o.focusNode,
        focusOffset: o.focusOffset
    }), jr && Qr(jr, o) || (jr = o, o = us(ml, "onSelect"), 0 < o.length && (t = new yc("onSelect", "select", null, t, n), e.push({
        event: t,
        listeners: o
    }), t.target = ko)))
}

function Pa(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n
}
var bo = {
        animationend: Pa("Animation", "AnimationEnd"),
        animationiteration: Pa("Animation", "AnimationIteration"),
        animationstart: Pa("Animation", "AnimationStart"),
        transitionend: Pa("Transition", "TransitionEnd")
    },
    bi = {},
    Pf = {};
Kt && (Pf = document.createElement("div").style, "AnimationEvent" in window || (delete bo.animationend.animation, delete bo.animationiteration.animation, delete bo.animationstart.animation), "TransitionEvent" in window || delete bo.transitionend.transition);

function zs(e) {
    if (bi[e]) return bi[e];
    if (!bo[e]) return e;
    var t = bo[e],
        n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in Pf) return bi[e] = t[n];
    return e
}
var Af = zs("animationend"),
    Tf = zs("animationiteration"),
    Df = zs("animationstart"),
    Rf = zs("transitionend"),
    jf = new Map,
    Xd = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");

function Bn(e, t) {
    jf.set(e, t), mo(t, [e])
}
for (var Pi = 0; Pi < Xd.length; Pi++) {
    var Ai = Xd[Pi],
        dv = Ai.toLowerCase(),
        uv = Ai[0].toUpperCase() + Ai.slice(1);
    Bn(dv, "on" + uv)
}
Bn(Af, "onAnimationEnd");
Bn(Tf, "onAnimationIteration");
Bn(Df, "onAnimationStart");
Bn("dblclick", "onDoubleClick");
Bn("focusin", "onFocus");
Bn("focusout", "onBlur");
Bn(Rf, "onTransitionEnd");
Zo("onMouseEnter", ["mouseout", "mouseover"]);
Zo("onMouseLeave", ["mouseout", "mouseover"]);
Zo("onPointerEnter", ["pointerout", "pointerover"]);
Zo("onPointerLeave", ["pointerout", "pointerover"]);
mo("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
mo("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
mo("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
mo("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
mo("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
mo("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Pr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
    pv = new Set("cancel close invalid load scroll toggle".split(" ").concat(Pr));

function qd(e, t, n) {
    var o = e.type || "unknown-event";
    e.currentTarget = n, dx(o, t, void 0, e), e.currentTarget = null
}

function Of(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var o = e[n],
            r = o.event;
        o = o.listeners;
        e: {
            var a = void 0;
            if (t)
                for (var s = o.length - 1; 0 <= s; s--) {
                    var i = o[s],
                        l = i.instance,
                        c = i.currentTarget;
                    if (i = i.listener, l !== a && r.isPropagationStopped()) break e;
                    qd(r, i, c), a = l
                } else
                    for (s = 0; s < o.length; s++) {
                        if (i = o[s], l = i.instance, c = i.currentTarget, i = i.listener, l !== a && r.isPropagationStopped()) break e;
                        qd(r, i, c), a = l
                    }
        }
    }
    if (ss) throw e = dl, ss = !1, dl = null, e
}

function re(e, t) {
    var n = t[wl];
    n === void 0 && (n = t[wl] = new Set);
    var o = e + "__bubble";
    n.has(o) || (_f(t, e, 2, !1), n.add(o))
}

function Ti(e, t, n) {
    var o = 0;
    t && (o |= 4), _f(n, e, o, t)
}
var Aa = "_reactListening" + Math.random().toString(36).slice(2);

function Kr(e) {
    if (!e[Aa]) {
        e[Aa] = !0, $p.forEach(function(n) {
            n !== "selectionchange" && (pv.has(n) || Ti(n, !1, e), Ti(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Aa] || (t[Aa] = !0, Ti("selectionchange", !1, t))
    }
}

function _f(e, t, n, o) {
    switch (gf(t)) {
        case 1:
            var r = kx;
            break;
        case 4:
            r = bx;
            break;
        default:
            r = vc
    }
    n = r.bind(null, t, n, e), r = void 0, !cl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (r = !0), o ? r !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: r
    }) : e.addEventListener(t, n, !0) : r !== void 0 ? e.addEventListener(t, n, {
        passive: r
    }) : e.addEventListener(t, n, !1)
}

function Di(e, t, n, o, r) {
    var a = o;
    if (!(t & 1) && !(t & 2) && o !== null) e: for (;;) {
        if (o === null) return;
        var s = o.tag;
        if (s === 3 || s === 4) {
            var i = o.stateNode.containerInfo;
            if (i === r || i.nodeType === 8 && i.parentNode === r) break;
            if (s === 4)
                for (s = o.return; s !== null;) {
                    var l = s.tag;
                    if ((l === 3 || l === 4) && (l = s.stateNode.containerInfo, l === r || l.nodeType === 8 && l.parentNode === r)) return;
                    s = s.return
                }
            for (; i !== null;) {
                if (s = Xn(i), s === null) return;
                if (l = s.tag, l === 5 || l === 6) {
                    o = a = s;
                    continue e
                }
                i = i.parentNode
            }
        }
        o = o.return
    } of (function() {
        var c = a,
            d = fc(n),
            p = [];
        e: {
            var m = jf.get(e);
            if (m !== void 0) {
                var u = yc,
                    C = e;
                switch (e) {
                    case "keypress":
                        if (Qa(n) === 0) break e;
                    case "keydown":
                    case "keyup":
                        u = Ux;
                        break;
                    case "focusin":
                        C = "focus", u = Ei;
                        break;
                    case "focusout":
                        C = "blur", u = Ei;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        u = Ei;
                        break;
                    case "click":
                        if (n.button === 2) break e;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        u = Fd;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        u = Tx;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        u = Wx;
                        break;
                    case Af:
                    case Tf:
                    case Df:
                        u = jx;
                        break;
                    case Rf:
                        u = Kx;
                        break;
                    case "scroll":
                        u = Px;
                        break;
                    case "wheel":
                        u = Gx;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        u = _x;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        u = $d
                }
                var v = (t & 4) !== 0,
                    y = !v && e === "scroll",
                    h = v ? m !== null ? m + "Capture" : null : m;
                v = [];
                for (var f = c, x; f !== null;) {
                    x = f;
                    var S = x.stateNode;
                    if (x.tag === 5 && S !== null && (x = S, h !== null && (S = $r(f, h), S != null && v.push(Yr(f, S, x)))), y) break;
                    f = f.return
                }
                0 < v.length && (m = new u(m, C, null, n, d), p.push({
                    event: m,
                    listeners: v
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (m = e === "mouseover" || e === "pointerover", u = e === "mouseout" || e === "pointerout", m && n !== il && (C = n.relatedTarget || n.fromElement) && (Xn(C) || C[Yt])) break e;
                if ((u || m) && (m = d.window === d ? d : (m = d.ownerDocument) ? m.defaultView || m.parentWindow : window, u ? (C = n.relatedTarget || n.toElement, u = c, C = C ? Xn(C) : null, C !== null && (y = ho(C), C !== y || C.tag !== 5 && C.tag !== 6) && (C = null)) : (u = null, C = c), u !== C)) {
                    if (v = Fd, S = "onMouseLeave", h = "onMouseEnter", f = "mouse", (e === "pointerout" || e === "pointerover") && (v = $d, S = "onPointerLeave", h = "onPointerEnter", f = "pointer"), y = u == null ? m : Po(u), x = C == null ? m : Po(C), m = new v(S, f + "leave", u, n, d), m.target = y, m.relatedTarget = x, S = null, Xn(d) === c && (v = new v(h, f + "enter", C, n, d), v.target = x, v.relatedTarget = y, S = v), y = S, u && C) t: {
                        for (v = u, h = C, f = 0, x = v; x; x = So(x)) f++;
                        for (x = 0, S = h; S; S = So(S)) x++;
                        for (; 0 < f - x;) v = So(v),
                        f--;
                        for (; 0 < x - f;) h = So(h),
                        x--;
                        for (; f--;) {
                            if (v === h || h !== null && v === h.alternate) break t;
                            v = So(v), h = So(h)
                        }
                        v = null
                    }
                    else v = null;
                    u !== null && Zd(p, m, u, v, !1), C !== null && y !== null && Zd(p, y, C, v, !0)
                }
            }
            e: {
                if (m = c ? Po(c) : window, u = m.nodeName && m.nodeName.toLowerCase(), u === "select" || u === "input" && m.type === "file") var I = nv;
                else if (Hd(m))
                    if (Ef) I = sv;
                    else {
                        I = rv;
                        var E = ov
                    }
                else(u = m.nodeName) && u.toLowerCase() === "input" && (m.type === "checkbox" || m.type === "radio") && (I = av);
                if (I && (I = I(e, c))) {
                    If(p, I, n, d);
                    break e
                }
                E && E(e, m, c),
                e === "focusout" && (E = m._wrapperState) && E.controlled && m.type === "number" && nl(m, "number", m.value)
            }
            switch (E = c ? Po(c) : window, e) {
                case "focusin":
                    (Hd(E) || E.contentEditable === "true") && (ko = E, ml = c, jr = null);
                    break;
                case "focusout":
                    jr = ml = ko = null;
                    break;
                case "mousedown":
                    hl = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    hl = !1, Gd(p, n, d);
                    break;
                case "selectionchange":
                    if (cv) break;
                case "keydown":
                case "keyup":
                    Gd(p, n, d)
            }
            var N;
            if (Cc) e: {
                switch (e) {
                    case "compositionstart":
                        var A = "onCompositionStart";
                        break e;
                    case "compositionend":
                        A = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        A = "onCompositionUpdate";
                        break e
                }
                A = void 0
            }
            else No ? Cf(e, n) && (A = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (A = "onCompositionStart");A && (wf && n.locale !== "ko" && (No || A !== "onCompositionStart" ? A === "onCompositionEnd" && No && (N = yf()) : (Cn = d, gc = "value" in Cn ? Cn.value : Cn.textContent, No = !0)), E = us(c, A), 0 < E.length && (A = new zd(A, e, null, n, d), p.push({
                event: A,
                listeners: E
            }), N ? A.data = N : (N = Sf(n), N !== null && (A.data = N)))),
            (N = qx ? Zx(e, n) : Jx(e, n)) && (c = us(c, "onBeforeInput"), 0 < c.length && (d = new zd("onBeforeInput", "beforeinput", null, n, d), p.push({
                event: d,
                listeners: c
            }), d.data = N))
        }
        Of(p, t)
    })
}

function Yr(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}

function us(e, t) {
    for (var n = t + "Capture", o = []; e !== null;) {
        var r = e,
            a = r.stateNode;
        r.tag === 5 && a !== null && (r = a, a = $r(e, n), a != null && o.unshift(Yr(e, a, r)), a = $r(e, t), a != null && o.push(Yr(e, a, r))), e = e.return
    }
    return o
}

function So(e) {
    if (e === null) return null;
    do e = e.return; while (e && e.tag !== 5);
    return e || null
}

function Zd(e, t, n, o, r) {
    for (var a = t._reactName, s = []; n !== null && n !== o;) {
        var i = n,
            l = i.alternate,
            c = i.stateNode;
        if (l !== null && l === o) break;
        i.tag === 5 && c !== null && (i = c, r ? (l = $r(n, a), l != null && s.unshift(Yr(n, l, i))) : r || (l = $r(n, a), l != null && s.push(Yr(n, l, i)))), n = n.return
    }
    s.length !== 0 && e.push({
        event: t,
        listeners: s
    })
}
var fv = /\r\n?/g,
    mv = /\u0000|\uFFFD/g;

function Jd(e) {
    return (typeof e == "string" ? e : "" + e).replace(fv, `
`).replace(mv, "")
}

function Ta(e, t, n) {
    if (t = Jd(t), Jd(e) !== t && n) throw Error(T(425))
}

function ps() {}
var xl = null,
    vl = null;

function gl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var yl = typeof setTimeout == "function" ? setTimeout : void 0,
    hv = typeof clearTimeout == "function" ? clearTimeout : void 0,
    eu = typeof Promise == "function" ? Promise : void 0,
    xv = typeof queueMicrotask == "function" ? queueMicrotask : typeof eu < "u" ? function(e) {
        return eu.resolve(null).then(e).catch(vv)
    } : yl;

function vv(e) {
    setTimeout(function() {
        throw e
    })
}

function Ri(e, t) {
    var n = t,
        o = 0;
    do {
        var r = n.nextSibling;
        if (e.removeChild(n), r && r.nodeType === 8)
            if (n = r.data, n === "/$") {
                if (o === 0) {
                    e.removeChild(r), Hr(t);
                    return
                }
                o--
            } else n !== "$" && n !== "$?" && n !== "$!" || o++;
        n = r
    } while (n);
    Hr(t)
}

function bn(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
            if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
            if (t === "/$") return null
        }
    }
    return e
}

function tu(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0) return e;
                t--
            } else n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var cr = Math.random().toString(36).slice(2),
    Dt = "__reactFiber$" + cr,
    Gr = "__reactProps$" + cr,
    Yt = "__reactContainer$" + cr,
    wl = "__reactEvents$" + cr,
    gv = "__reactListeners$" + cr,
    yv = "__reactHandles$" + cr;

function Xn(e) {
    var t = e[Dt];
    if (t) return t;
    for (var n = e.parentNode; n;) {
        if (t = n[Yt] || n[Dt]) {
            if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
                for (e = tu(e); e !== null;) {
                    if (n = e[Dt]) return n;
                    e = tu(e)
                }
            return t
        }
        e = n, n = e.parentNode
    }
    return null
}

function ua(e) {
    return e = e[Dt] || e[Yt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}

function Po(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(T(33))
}

function $s(e) {
    return e[Gr] || null
}
var Cl = [],
    Ao = -1;

function Fn(e) {
    return {
        current: e
    }
}

function ae(e) {
    0 > Ao || (e.current = Cl[Ao], Cl[Ao] = null, Ao--)
}

function ne(e, t) {
    Ao++, Cl[Ao] = e.current, e.current = t
}
var jn = {},
    Te = Fn(jn),
    Ue = Fn(!1),
    io = jn;

function Jo(e, t) {
    var n = e.type.contextTypes;
    if (!n) return jn;
    var o = e.stateNode;
    if (o && o.__reactInternalMemoizedUnmaskedChildContext === t) return o.__reactInternalMemoizedMaskedChildContext;
    var r = {},
        a;
    for (a in n) r[a] = t[a];
    return o && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = r), r
}

function Ve(e) {
    return e = e.childContextTypes, e != null
}

function fs() {
    ae(Ue), ae(Te)
}

function nu(e, t, n) {
    if (Te.current !== jn) throw Error(T(168));
    ne(Te, t), ne(Ue, n)
}

function Mf(e, t, n) {
    var o = e.stateNode;
    if (t = t.childContextTypes, typeof o.getChildContext != "function") return n;
    o = o.getChildContext();
    for (var r in o)
        if (!(r in t)) throw Error(T(108, ox(e) || "Unknown", r));
    return de({}, n, o)
}

function ms(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || jn, io = Te.current, ne(Te, e), ne(Ue, Ue.current), !0
}

function ou(e, t, n) {
    var o = e.stateNode;
    if (!o) throw Error(T(169));
    n ? (e = Mf(e, t, io), o.__reactInternalMemoizedMergedChildContext = e, ae(Ue), ae(Te), ne(Te, e)) : ae(Ue), ne(Ue, n)
}
var Ut = null,
    Us = !1,
    ji = !1;

function Lf(e) {
    Ut === null ? Ut = [e] : Ut.push(e)
}

function wv(e) {
    Us = !0, Lf(e)
}

function zn() {
    if (!ji && Ut !== null) {
        ji = !0;
        var e = 0,
            t = ee;
        try {
            var n = Ut;
            for (ee = 1; e < n.length; e++) {
                var o = n[e];
                do o = o(!0); while (o !== null)
            }
            Ut = null, Us = !1
        } catch (r) {
            throw Ut !== null && (Ut = Ut.slice(e + 1)), lf(mc, zn), r
        } finally {
            ee = t, ji = !1
        }
    }
    return null
}
var To = [],
    Do = 0,
    hs = null,
    xs = 0,
    ot = [],
    rt = 0,
    lo = null,
    Ht = 1,
    Wt = "";

function Hn(e, t) {
    To[Do++] = xs, To[Do++] = hs, hs = e, xs = t
}

function Bf(e, t, n) {
    ot[rt++] = Ht, ot[rt++] = Wt, ot[rt++] = lo, lo = e;
    var o = Ht;
    e = Wt;
    var r = 32 - wt(o) - 1;
    o &= ~(1 << r), n += 1;
    var a = 32 - wt(t) + r;
    if (30 < a) {
        var s = r - r % 5;
        a = (o & (1 << s) - 1).toString(32), o >>= s, r -= s, Ht = 1 << 32 - wt(t) + r | n << r | o, Wt = a + e
    } else Ht = 1 << a | n << r | o, Wt = e
}

function Ic(e) {
    e.return !== null && (Hn(e, 1), Bf(e, 1, 0))
}

function Ec(e) {
    for (; e === hs;) hs = To[--Do], To[Do] = null, xs = To[--Do], To[Do] = null;
    for (; e === lo;) lo = ot[--rt], ot[rt] = null, Wt = ot[--rt], ot[rt] = null, Ht = ot[--rt], ot[rt] = null
}
var Xe = null,
    Ge = null,
    ie = !1,
    yt = null;

function Ff(e, t) {
    var n = at(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n)
}

function ru(e, t) {
    switch (e.tag) {
        case 5:
            var n = e.type;
            return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Xe = e, Ge = bn(t.firstChild), !0) : !1;
        case 6:
            return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Xe = e, Ge = null, !0) : !1;
        case 13:
            return t = t.nodeType !== 8 ? null : t, t !== null ? (n = lo !== null ? {
                id: Ht,
                overflow: Wt
            } : null, e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824
            }, n = at(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Xe = e, Ge = null, !0) : !1;
        default:
            return !1
    }
}

function Sl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}

function Il(e) {
    if (ie) {
        var t = Ge;
        if (t) {
            var n = t;
            if (!ru(e, t)) {
                if (Sl(e)) throw Error(T(418));
                t = bn(n.nextSibling);
                var o = Xe;
                t && ru(e, t) ? Ff(o, n) : (e.flags = e.flags & -4097 | 2, ie = !1, Xe = e)
            }
        } else {
            if (Sl(e)) throw Error(T(418));
            e.flags = e.flags & -4097 | 2, ie = !1, Xe = e
        }
    }
}

function au(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;) e = e.return;
    Xe = e
}

function Da(e) {
    if (e !== Xe) return !1;
    if (!ie) return au(e), ie = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !gl(e.type, e.memoizedProps)), t && (t = Ge)) {
        if (Sl(e)) throw zf(), Error(T(418));
        for (; t;) Ff(e, t), t = bn(t.nextSibling)
    }
    if (au(e), e.tag === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(T(317));
        e: {
            for (e = e.nextSibling, t = 0; e;) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            Ge = bn(e.nextSibling);
                            break e
                        }
                        t--
                    } else n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            Ge = null
        }
    } else Ge = Xe ? bn(e.stateNode.nextSibling) : null;
    return !0
}

function zf() {
    for (var e = Ge; e;) e = bn(e.nextSibling)
}

function er() {
    Ge = Xe = null, ie = !1
}

function Nc(e) {
    yt === null ? yt = [e] : yt.push(e)
}
var Cv = Jt.ReactCurrentBatchConfig;

function wr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner, n) {
                if (n.tag !== 1) throw Error(T(309));
                var o = n.stateNode
            }
            if (!o) throw Error(T(147, e));
            var r = o,
                a = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === a ? t.ref : (t = function(s) {
                var i = r.refs;
                s === null ? delete i[a] : i[a] = s
            }, t._stringRef = a, t)
        }
        if (typeof e != "string") throw Error(T(284));
        if (!n._owner) throw Error(T(290, e))
    }
    return e
}

function Ra(e, t) {
    throw e = Object.prototype.toString.call(t), Error(T(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}

function su(e) {
    var t = e._init;
    return t(e._payload)
}

function $f(e) {
    function t(h, f) {
        if (e) {
            var x = h.deletions;
            x === null ? (h.deletions = [f], h.flags |= 16) : x.push(f)
        }
    }

    function n(h, f) {
        if (!e) return null;
        for (; f !== null;) t(h, f), f = f.sibling;
        return null
    }

    function o(h, f) {
        for (h = new Map; f !== null;) f.key !== null ? h.set(f.key, f) : h.set(f.index, f), f = f.sibling;
        return h
    }

    function r(h, f) {
        return h = Dn(h, f), h.index = 0, h.sibling = null, h
    }

    function a(h, f, x) {
        return h.index = x, e ? (x = h.alternate, x !== null ? (x = x.index, x < f ? (h.flags |= 2, f) : x) : (h.flags |= 2, f)) : (h.flags |= 1048576, f)
    }

    function s(h) {
        return e && h.alternate === null && (h.flags |= 2), h
    }

    function i(h, f, x, S) {
        return f === null || f.tag !== 6 ? (f = zi(x, h.mode, S), f.return = h, f) : (f = r(f, x), f.return = h, f)
    }

    function l(h, f, x, S) {
        var I = x.type;
        return I === Eo ? d(h, f, x.props.children, S, x.key) : f !== null && (f.elementType === I || typeof I == "object" && I !== null && I.$$typeof === pn && su(I) === f.type) ? (S = r(f, x.props), S.ref = wr(h, f, x), S.return = h, S) : (S = Ja(x.type, x.key, x.props, null, h.mode, S), S.ref = wr(h, f, x), S.return = h, S)
    }

    function c(h, f, x, S) {
        return f === null || f.tag !== 4 || f.stateNode.containerInfo !== x.containerInfo || f.stateNode.implementation !== x.implementation ? (f = $i(x, h.mode, S), f.return = h, f) : (f = r(f, x.children || []), f.return = h, f)
    }

    function d(h, f, x, S, I) {
        return f === null || f.tag !== 7 ? (f = so(x, h.mode, S, I), f.return = h, f) : (f = r(f, x), f.return = h, f)
    }

    function p(h, f, x) {
        if (typeof f == "string" && f !== "" || typeof f == "number") return f = zi("" + f, h.mode, x), f.return = h, f;
        if (typeof f == "object" && f !== null) {
            switch (f.$$typeof) {
                case Ca:
                    return x = Ja(f.type, f.key, f.props, null, h.mode, x), x.ref = wr(h, null, f), x.return = h, x;
                case Io:
                    return f = $i(f, h.mode, x), f.return = h, f;
                case pn:
                    var S = f._init;
                    return p(h, S(f._payload), x)
            }
            if (kr(f) || hr(f)) return f = so(f, h.mode, x, null), f.return = h, f;
            Ra(h, f)
        }
        return null
    }

    function m(h, f, x, S) {
        var I = f !== null ? f.key : null;
        if (typeof x == "string" && x !== "" || typeof x == "number") return I !== null ? null : i(h, f, "" + x, S);
        if (typeof x == "object" && x !== null) {
            switch (x.$$typeof) {
                case Ca:
                    return x.key === I ? l(h, f, x, S) : null;
                case Io:
                    return x.key === I ? c(h, f, x, S) : null;
                case pn:
                    return I = x._init, m(h, f, I(x._payload), S)
            }
            if (kr(x) || hr(x)) return I !== null ? null : d(h, f, x, S, null);
            Ra(h, x)
        }
        return null
    }

    function u(h, f, x, S, I) {
        if (typeof S == "string" && S !== "" || typeof S == "number") return h = h.get(x) || null, i(f, h, "" + S, I);
        if (typeof S == "object" && S !== null) {
            switch (S.$$typeof) {
                case Ca:
                    return h = h.get(S.key === null ? x : S.key) || null, l(f, h, S, I);
                case Io:
                    return h = h.get(S.key === null ? x : S.key) || null, c(f, h, S, I);
                case pn:
                    var E = S._init;
                    return u(h, f, x, E(S._payload), I)
            }
            if (kr(S) || hr(S)) return h = h.get(x) || null, d(f, h, S, I, null);
            Ra(f, S)
        }
        return null
    }

    function C(h, f, x, S) {
        for (var I = null, E = null, N = f, A = f = 0, j = null; N !== null && A < x.length; A++) {
            N.index > A ? (j = N, N = null) : j = N.sibling;
            var R = m(h, N, x[A], S);
            if (R === null) {
                N === null && (N = j);
                break
            }
            e && N && R.alternate === null && t(h, N), f = a(R, f, A), E === null ? I = R : E.sibling = R, E = R, N = j
        }
        if (A === x.length) return n(h, N), ie && Hn(h, A), I;
        if (N === null) {
            for (; A < x.length; A++) N = p(h, x[A], S), N !== null && (f = a(N, f, A), E === null ? I = N : E.sibling = N, E = N);
            return ie && Hn(h, A), I
        }
        for (N = o(h, N); A < x.length; A++) j = u(N, h, A, x[A], S), j !== null && (e && j.alternate !== null && N.delete(j.key === null ? A : j.key), f = a(j, f, A), E === null ? I = j : E.sibling = j, E = j);
        return e && N.forEach(function(F) {
            return t(h, F)
        }), ie && Hn(h, A), I
    }

    function v(h, f, x, S) {
        var I = hr(x);
        if (typeof I != "function") throw Error(T(150));
        if (x = I.call(x), x == null) throw Error(T(151));
        for (var E = I = null, N = f, A = f = 0, j = null, R = x.next(); N !== null && !R.done; A++, R = x.next()) {
            N.index > A ? (j = N, N = null) : j = N.sibling;
            var F = m(h, N, R.value, S);
            if (F === null) {
                N === null && (N = j);
                break
            }
            e && N && F.alternate === null && t(h, N), f = a(F, f, A), E === null ? I = F : E.sibling = F, E = F, N = j
        }
        if (R.done) return n(h, N), ie && Hn(h, A), I;
        if (N === null) {
            for (; !R.done; A++, R = x.next()) R = p(h, R.value, S), R !== null && (f = a(R, f, A), E === null ? I = R : E.sibling = R, E = R);
            return ie && Hn(h, A), I
        }
        for (N = o(h, N); !R.done; A++, R = x.next()) R = u(N, h, A, R.value, S), R !== null && (e && R.alternate !== null && N.delete(R.key === null ? A : R.key), f = a(R, f, A), E === null ? I = R : E.sibling = R, E = R);
        return e && N.forEach(function(L) {
            return t(h, L)
        }), ie && Hn(h, A), I
    }

    function y(h, f, x, S) {
        if (typeof x == "object" && x !== null && x.type === Eo && x.key === null && (x = x.props.children), typeof x == "object" && x !== null) {
            switch (x.$$typeof) {
                case Ca:
                    e: {
                        for (var I = x.key, E = f; E !== null;) {
                            if (E.key === I) {
                                if (I = x.type, I === Eo) {
                                    if (E.tag === 7) {
                                        n(h, E.sibling), f = r(E, x.props.children), f.return = h, h = f;
                                        break e
                                    }
                                } else if (E.elementType === I || typeof I == "object" && I !== null && I.$$typeof === pn && su(I) === E.type) {
                                    n(h, E.sibling), f = r(E, x.props), f.ref = wr(h, E, x), f.return = h, h = f;
                                    break e
                                }
                                n(h, E);
                                break
                            } else t(h, E);
                            E = E.sibling
                        }
                        x.type === Eo ? (f = so(x.props.children, h.mode, S, x.key), f.return = h, h = f) : (S = Ja(x.type, x.key, x.props, null, h.mode, S), S.ref = wr(h, f, x), S.return = h, h = S)
                    }
                    return s(h);
                case Io:
                    e: {
                        for (E = x.key; f !== null;) {
                            if (f.key === E)
                                if (f.tag === 4 && f.stateNode.containerInfo === x.containerInfo && f.stateNode.implementation === x.implementation) {
                                    n(h, f.sibling), f = r(f, x.children || []), f.return = h, h = f;
                                    break e
                                } else {
                                    n(h, f);
                                    break
                                }
                            else t(h, f);
                            f = f.sibling
                        }
                        f = $i(x, h.mode, S),
                        f.return = h,
                        h = f
                    }
                    return s(h);
                case pn:
                    return E = x._init, y(h, f, E(x._payload), S)
            }
            if (kr(x)) return C(h, f, x, S);
            if (hr(x)) return v(h, f, x, S);
            Ra(h, x)
        }
        return typeof x == "string" && x !== "" || typeof x == "number" ? (x = "" + x, f !== null && f.tag === 6 ? (n(h, f.sibling), f = r(f, x), f.return = h, h = f) : (n(h, f), f = zi(x, h.mode, S), f.return = h, h = f), s(h)) : n(h, f)
    }
    return y
}
var tr = $f(!0),
    Uf = $f(!1),
    vs = Fn(null),
    gs = null,
    Ro = null,
    kc = null;

function bc() {
    kc = Ro = gs = null
}

function Pc(e) {
    var t = vs.current;
    ae(vs), e._currentValue = t
}

function El(e, t, n) {
    for (; e !== null;) {
        var o = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t, o !== null && (o.childLanes |= t)) : o !== null && (o.childLanes & t) !== t && (o.childLanes |= t), e === n) break;
        e = e.return
    }
}

function Fo(e, t) {
    gs = e, kc = Ro = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && ($e = !0), e.firstContext = null)
}

function it(e) {
    var t = e._currentValue;
    if (kc !== e)
        if (e = {
                context: e,
                memoizedValue: t,
                next: null
            }, Ro === null) {
            if (gs === null) throw Error(T(308));
            Ro = e, gs.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else Ro = Ro.next = e;
    return t
}
var qn = null;

function Ac(e) {
    qn === null ? qn = [e] : qn.push(e)
}

function Vf(e, t, n, o) {
    var r = t.interleaved;
    return r === null ? (n.next = n, Ac(t)) : (n.next = r.next, r.next = n), t.interleaved = n, Gt(e, o)
}

function Gt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var fn = !1;

function Tc(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}

function Hf(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}

function Qt(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}

function Pn(e, t, n) {
    var o = e.updateQueue;
    if (o === null) return null;
    if (o = o.shared, q & 2) {
        var r = o.pending;
        return r === null ? t.next = t : (t.next = r.next, r.next = t), o.pending = t, Gt(e, n)
    }
    return r = o.interleaved, r === null ? (t.next = t, Ac(o)) : (t.next = r.next, r.next = t), o.interleaved = t, Gt(e, n)
}

function Ka(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
        var o = t.lanes;
        o &= e.pendingLanes, n |= o, t.lanes = n, hc(e, n)
    }
}

function iu(e, t) {
    var n = e.updateQueue,
        o = e.alternate;
    if (o !== null && (o = o.updateQueue, n === o)) {
        var r = null,
            a = null;
        if (n = n.firstBaseUpdate, n !== null) {
            do {
                var s = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                a === null ? r = a = s : a = a.next = s, n = n.next
            } while (n !== null);
            a === null ? r = a = t : a = a.next = t
        } else r = a = t;
        n = {
            baseState: o.baseState,
            firstBaseUpdate: r,
            lastBaseUpdate: a,
            shared: o.shared,
            effects: o.effects
        }, e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t
}

function ys(e, t, n, o) {
    var r = e.updateQueue;
    fn = !1;
    var a = r.firstBaseUpdate,
        s = r.lastBaseUpdate,
        i = r.shared.pending;
    if (i !== null) {
        r.shared.pending = null;
        var l = i,
            c = l.next;
        l.next = null, s === null ? a = c : s.next = c, s = l;
        var d = e.alternate;
        d !== null && (d = d.updateQueue, i = d.lastBaseUpdate, i !== s && (i === null ? d.firstBaseUpdate = c : i.next = c, d.lastBaseUpdate = l))
    }
    if (a !== null) {
        var p = r.baseState;
        s = 0, d = c = l = null, i = a;
        do {
            var m = i.lane,
                u = i.eventTime;
            if ((o & m) === m) {
                d !== null && (d = d.next = {
                    eventTime: u,
                    lane: 0,
                    tag: i.tag,
                    payload: i.payload,
                    callback: i.callback,
                    next: null
                });
                e: {
                    var C = e,
                        v = i;
                    switch (m = t, u = n, v.tag) {
                        case 1:
                            if (C = v.payload, typeof C == "function") {
                                p = C.call(u, p, m);
                                break e
                            }
                            p = C;
                            break e;
                        case 3:
                            C.flags = C.flags & -65537 | 128;
                        case 0:
                            if (C = v.payload, m = typeof C == "function" ? C.call(u, p, m) : C, m == null) break e;
                            p = de({}, p, m);
                            break e;
                        case 2:
                            fn = !0
                    }
                }
                i.callback !== null && i.lane !== 0 && (e.flags |= 64, m = r.effects, m === null ? r.effects = [i] : m.push(i))
            } else u = {
                eventTime: u,
                lane: m,
                tag: i.tag,
                payload: i.payload,
                callback: i.callback,
                next: null
            }, d === null ? (c = d = u, l = p) : d = d.next = u, s |= m;
            if (i = i.next, i === null) {
                if (i = r.shared.pending, i === null) break;
                m = i, i = m.next, m.next = null, r.lastBaseUpdate = m, r.shared.pending = null
            }
        } while (!0);
        if (d === null && (l = p), r.baseState = l, r.firstBaseUpdate = c, r.lastBaseUpdate = d, t = r.shared.interleaved, t !== null) {
            r = t;
            do s |= r.lane, r = r.next; while (r !== t)
        } else a === null && (r.shared.lanes = 0);
        uo |= s, e.lanes = s, e.memoizedState = p
    }
}

function lu(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null)
        for (t = 0; t < e.length; t++) {
            var o = e[t],
                r = o.callback;
            if (r !== null) {
                if (o.callback = null, o = n, typeof r != "function") throw Error(T(191, r));
                r.call(o)
            }
        }
}
var pa = {},
    Ot = Fn(pa),
    Xr = Fn(pa),
    qr = Fn(pa);

function Zn(e) {
    if (e === pa) throw Error(T(174));
    return e
}

function Dc(e, t) {
    switch (ne(qr, t), ne(Xr, e), ne(Ot, pa), e = t.nodeType, e) {
        case 9:
        case 11:
            t = (t = t.documentElement) ? t.namespaceURI : rl(null, "");
            break;
        default:
            e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = rl(t, e)
    }
    ae(Ot), ne(Ot, t)
}

function nr() {
    ae(Ot), ae(Xr), ae(qr)
}

function Wf(e) {
    Zn(qr.current);
    var t = Zn(Ot.current),
        n = rl(t, e.type);
    t !== n && (ne(Xr, e), ne(Ot, n))
}

function Rc(e) {
    Xr.current === e && (ae(Ot), ae(Xr))
}
var le = Fn(0);

function ws(e) {
    for (var t = e; t !== null;) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128) return t
        } else if (t.child !== null) {
            t.child.return = t, t = t.child;
            continue
        }
        if (t === e) break;
        for (; t.sibling === null;) {
            if (t.return === null || t.return === e) return null;
            t = t.return
        }
        t.sibling.return = t.return, t = t.sibling
    }
    return null
}
var Oi = [];

function jc() {
    for (var e = 0; e < Oi.length; e++) Oi[e]._workInProgressVersionPrimary = null;
    Oi.length = 0
}
var Ya = Jt.ReactCurrentDispatcher,
    _i = Jt.ReactCurrentBatchConfig,
    co = 0,
    ce = null,
    xe = null,
    ye = null,
    Cs = !1,
    Or = !1,
    Zr = 0,
    Sv = 0;

function ke() {
    throw Error(T(321))
}

function Oc(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!St(e[n], t[n])) return !1;
    return !0
}

function _c(e, t, n, o, r, a) {
    if (co = a, ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Ya.current = e === null || e.memoizedState === null ? kv : bv, e = n(o, r), Or) {
        a = 0;
        do {
            if (Or = !1, Zr = 0, 25 <= a) throw Error(T(301));
            a += 1, ye = xe = null, t.updateQueue = null, Ya.current = Pv, e = n(o, r)
        } while (Or)
    }
    if (Ya.current = Ss, t = xe !== null && xe.next !== null, co = 0, ye = xe = ce = null, Cs = !1, t) throw Error(T(300));
    return e
}

function Mc() {
    var e = Zr !== 0;
    return Zr = 0, e
}

function bt() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return ye === null ? ce.memoizedState = ye = e : ye = ye.next = e, ye
}

function lt() {
    if (xe === null) {
        var e = ce.alternate;
        e = e !== null ? e.memoizedState : null
    } else e = xe.next;
    var t = ye === null ? ce.memoizedState : ye.next;
    if (t !== null) ye = t, xe = e;
    else {
        if (e === null) throw Error(T(310));
        xe = e, e = {
            memoizedState: xe.memoizedState,
            baseState: xe.baseState,
            baseQueue: xe.baseQueue,
            queue: xe.queue,
            next: null
        }, ye === null ? ce.memoizedState = ye = e : ye = ye.next = e
    }
    return ye
}

function Jr(e, t) {
    return typeof t == "function" ? t(e) : t
}

function Mi(e) {
    var t = lt(),
        n = t.queue;
    if (n === null) throw Error(T(311));
    n.lastRenderedReducer = e;
    var o = xe,
        r = o.baseQueue,
        a = n.pending;
    if (a !== null) {
        if (r !== null) {
            var s = r.next;
            r.next = a.next, a.next = s
        }
        o.baseQueue = r = a, n.pending = null
    }
    if (r !== null) {
        a = r.next, o = o.baseState;
        var i = s = null,
            l = null,
            c = a;
        do {
            var d = c.lane;
            if ((co & d) === d) l !== null && (l = l.next = {
                lane: 0,
                action: c.action,
                hasEagerState: c.hasEagerState,
                eagerState: c.eagerState,
                next: null
            }), o = c.hasEagerState ? c.eagerState : e(o, c.action);
            else {
                var p = {
                    lane: d,
                    action: c.action,
                    hasEagerState: c.hasEagerState,
                    eagerState: c.eagerState,
                    next: null
                };
                l === null ? (i = l = p, s = o) : l = l.next = p, ce.lanes |= d, uo |= d
            }
            c = c.next
        } while (c !== null && c !== a);
        l === null ? s = o : l.next = i, St(o, t.memoizedState) || ($e = !0), t.memoizedState = o, t.baseState = s, t.baseQueue = l, n.lastRenderedState = o
    }
    if (e = n.interleaved, e !== null) {
        r = e;
        do a = r.lane, ce.lanes |= a, uo |= a, r = r.next; while (r !== e)
    } else r === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}

function Li(e) {
    var t = lt(),
        n = t.queue;
    if (n === null) throw Error(T(311));
    n.lastRenderedReducer = e;
    var o = n.dispatch,
        r = n.pending,
        a = t.memoizedState;
    if (r !== null) {
        n.pending = null;
        var s = r = r.next;
        do a = e(a, s.action), s = s.next; while (s !== r);
        St(a, t.memoizedState) || ($e = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a
    }
    return [a, o]
}

function Qf() {}

function Kf(e, t) {
    var n = ce,
        o = lt(),
        r = t(),
        a = !St(o.memoizedState, r);
    if (a && (o.memoizedState = r, $e = !0), o = o.queue, Lc(Xf.bind(null, n, o, e), [e]), o.getSnapshot !== t || a || ye !== null && ye.memoizedState.tag & 1) {
        if (n.flags |= 2048, ea(9, Gf.bind(null, n, o, r, t), void 0, null), we === null) throw Error(T(349));
        co & 30 || Yf(n, t, r)
    }
    return r
}

function Yf(e, t, n) {
    e.flags |= 16384, e = {
        getSnapshot: t,
        value: n
    }, t = ce.updateQueue, t === null ? (t = {
        lastEffect: null,
        stores: null
    }, ce.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e))
}

function Gf(e, t, n, o) {
    t.value = n, t.getSnapshot = o, qf(t) && Zf(e)
}

function Xf(e, t, n) {
    return n(function() {
        qf(t) && Zf(e)
    })
}

function qf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !St(e, n)
    } catch {
        return !0
    }
}

function Zf(e) {
    var t = Gt(e, 1);
    t !== null && Ct(t, e, 1, -1)
}

function cu(e) {
    var t = bt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Jr,
        lastRenderedState: e
    }, t.queue = e, e = e.dispatch = Nv.bind(null, ce, e), [t.memoizedState, e]
}

function ea(e, t, n, o) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: o,
        next: null
    }, t = ce.updateQueue, t === null ? (t = {
        lastEffect: null,
        stores: null
    }, ce.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (o = n.next, n.next = e, e.next = o, t.lastEffect = e)), e
}

function Jf() {
    return lt().memoizedState
}

function Ga(e, t, n, o) {
    var r = bt();
    ce.flags |= e, r.memoizedState = ea(1 | t, n, void 0, o === void 0 ? null : o)
}

function Vs(e, t, n, o) {
    var r = lt();
    o = o === void 0 ? null : o;
    var a = void 0;
    if (xe !== null) {
        var s = xe.memoizedState;
        if (a = s.destroy, o !== null && Oc(o, s.deps)) {
            r.memoizedState = ea(t, n, a, o);
            return
        }
    }
    ce.flags |= e, r.memoizedState = ea(1 | t, n, a, o)
}

function du(e, t) {
    return Ga(8390656, 8, e, t)
}

function Lc(e, t) {
    return Vs(2048, 8, e, t)
}

function em(e, t) {
    return Vs(4, 2, e, t)
}

function tm(e, t) {
    return Vs(4, 4, e, t)
}

function nm(e, t) {
    if (typeof t == "function") return e = e(), t(e),
        function() {
            t(null)
        };
    if (t != null) return e = e(), t.current = e,
        function() {
            t.current = null
        }
}

function om(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Vs(4, 4, nm.bind(null, t, e), n)
}

function Bc() {}

function rm(e, t) {
    var n = lt();
    t = t === void 0 ? null : t;
    var o = n.memoizedState;
    return o !== null && t !== null && Oc(t, o[1]) ? o[0] : (n.memoizedState = [e, t], e)
}

function am(e, t) {
    var n = lt();
    t = t === void 0 ? null : t;
    var o = n.memoizedState;
    return o !== null && t !== null && Oc(t, o[1]) ? o[0] : (e = e(), n.memoizedState = [e, t], e)
}

function sm(e, t, n) {
    return co & 21 ? (St(n, t) || (n = uf(), ce.lanes |= n, uo |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, $e = !0), e.memoizedState = n)
}

function Iv(e, t) {
    var n = ee;
    ee = n !== 0 && 4 > n ? n : 4, e(!0);
    var o = _i.transition;
    _i.transition = {};
    try {
        e(!1), t()
    } finally {
        ee = n, _i.transition = o
    }
}

function im() {
    return lt().memoizedState
}

function Ev(e, t, n) {
    var o = Tn(e);
    if (n = {
            lane: o,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        }, lm(e)) cm(t, n);
    else if (n = Vf(e, t, n, o), n !== null) {
        var r = _e();
        Ct(n, e, o, r), dm(n, t, o)
    }
}

function Nv(e, t, n) {
    var o = Tn(e),
        r = {
            lane: o,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
    if (lm(e)) cm(t, r);
    else {
        var a = e.alternate;
        if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
            var s = t.lastRenderedState,
                i = a(s, n);
            if (r.hasEagerState = !0, r.eagerState = i, St(i, s)) {
                var l = t.interleaved;
                l === null ? (r.next = r, Ac(t)) : (r.next = l.next, l.next = r), t.interleaved = r;
                return
            }
        } catch {} finally {}
        n = Vf(e, t, r, o), n !== null && (r = _e(), Ct(n, e, o, r), dm(n, t, o))
    }
}

function lm(e) {
    var t = e.alternate;
    return e === ce || t !== null && t === ce
}

function cm(e, t) {
    Or = Cs = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t
}

function dm(e, t, n) {
    if (n & 4194240) {
        var o = t.lanes;
        o &= e.pendingLanes, n |= o, t.lanes = n, hc(e, n)
    }
}
var Ss = {
        readContext: it,
        useCallback: ke,
        useContext: ke,
        useEffect: ke,
        useImperativeHandle: ke,
        useInsertionEffect: ke,
        useLayoutEffect: ke,
        useMemo: ke,
        useReducer: ke,
        useRef: ke,
        useState: ke,
        useDebugValue: ke,
        useDeferredValue: ke,
        useTransition: ke,
        useMutableSource: ke,
        useSyncExternalStore: ke,
        useId: ke,
        unstable_isNewReconciler: !1
    },
    kv = {
        readContext: it,
        useCallback: function(e, t) {
            return bt().memoizedState = [e, t === void 0 ? null : t], e
        },
        useContext: it,
        useEffect: du,
        useImperativeHandle: function(e, t, n) {
            return n = n != null ? n.concat([e]) : null, Ga(4194308, 4, nm.bind(null, t, e), n)
        },
        useLayoutEffect: function(e, t) {
            return Ga(4194308, 4, e, t)
        },
        useInsertionEffect: function(e, t) {
            return Ga(4, 2, e, t)
        },
        useMemo: function(e, t) {
            var n = bt();
            return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e
        },
        useReducer: function(e, t, n) {
            var o = bt();
            return t = n !== void 0 ? n(t) : t, o.memoizedState = o.baseState = t, e = {
                pending: null,
                interleaved: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: e,
                lastRenderedState: t
            }, o.queue = e, e = e.dispatch = Ev.bind(null, ce, e), [o.memoizedState, e]
        },
        useRef: function(e) {
            var t = bt();
            return e = {
                current: e
            }, t.memoizedState = e
        },
        useState: cu,
        useDebugValue: Bc,
        useDeferredValue: function(e) {
            return bt().memoizedState = e
        },
        useTransition: function() {
            var e = cu(!1),
                t = e[0];
            return e = Iv.bind(null, e[1]), bt().memoizedState = e, [t, e]
        },
        useMutableSource: function() {},
        useSyncExternalStore: function(e, t, n) {
            var o = ce,
                r = bt();
            if (ie) {
                if (n === void 0) throw Error(T(407));
                n = n()
            } else {
                if (n = t(), we === null) throw Error(T(349));
                co & 30 || Yf(o, t, n)
            }
            r.memoizedState = n;
            var a = {
                value: n,
                getSnapshot: t
            };
            return r.queue = a, du(Xf.bind(null, o, a, e), [e]), o.flags |= 2048, ea(9, Gf.bind(null, o, a, n, t), void 0, null), n
        },
        useId: function() {
            var e = bt(),
                t = we.identifierPrefix;
            if (ie) {
                var n = Wt,
                    o = Ht;
                n = (o & ~(1 << 32 - wt(o) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Zr++, 0 < n && (t += "H" + n.toString(32)), t += ":"
            } else n = Sv++, t = ":" + t + "r" + n.toString(32) + ":";
            return e.memoizedState = t
        },
        unstable_isNewReconciler: !1
    },
    bv = {
        readContext: it,
        useCallback: rm,
        useContext: it,
        useEffect: Lc,
        useImperativeHandle: om,
        useInsertionEffect: em,
        useLayoutEffect: tm,
        useMemo: am,
        useReducer: Mi,
        useRef: Jf,
        useState: function() {
            return Mi(Jr)
        },
        useDebugValue: Bc,
        useDeferredValue: function(e) {
            var t = lt();
            return sm(t, xe.memoizedState, e)
        },
        useTransition: function() {
            var e = Mi(Jr)[0],
                t = lt().memoizedState;
            return [e, t]
        },
        useMutableSource: Qf,
        useSyncExternalStore: Kf,
        useId: im,
        unstable_isNewReconciler: !1
    },
    Pv = {
        readContext: it,
        useCallback: rm,
        useContext: it,
        useEffect: Lc,
        useImperativeHandle: om,
        useInsertionEffect: em,
        useLayoutEffect: tm,
        useMemo: am,
        useReducer: Li,
        useRef: Jf,
        useState: function() {
            return Li(Jr)
        },
        useDebugValue: Bc,
        useDeferredValue: function(e) {
            var t = lt();
            return xe === null ? t.memoizedState = e : sm(t, xe.memoizedState, e)
        },
        useTransition: function() {
            var e = Li(Jr)[0],
                t = lt().memoizedState;
            return [e, t]
        },
        useMutableSource: Qf,
        useSyncExternalStore: Kf,
        useId: im,
        unstable_isNewReconciler: !1
    };

function mt(e, t) {
    if (e && e.defaultProps) {
        t = de({}, t), e = e.defaultProps;
        for (var n in e) t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}

function Nl(e, t, n, o) {
    t = e.memoizedState, n = n(o, t), n = n == null ? t : de({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n)
}
var Hs = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? ho(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var o = _e(),
            r = Tn(e),
            a = Qt(o, r);
        a.payload = t, n != null && (a.callback = n), t = Pn(e, a, r), t !== null && (Ct(t, e, r, o), Ka(t, e, r))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var o = _e(),
            r = Tn(e),
            a = Qt(o, r);
        a.tag = 1, a.payload = t, n != null && (a.callback = n), t = Pn(e, a, r), t !== null && (Ct(t, e, r, o), Ka(t, e, r))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = _e(),
            o = Tn(e),
            r = Qt(n, o);
        r.tag = 2, t != null && (r.callback = t), t = Pn(e, r, o), t !== null && (Ct(t, e, o, n), Ka(t, e, o))
    }
};

function uu(e, t, n, o, r, a, s) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(o, a, s) : t.prototype && t.prototype.isPureReactComponent ? !Qr(n, o) || !Qr(r, a) : !0
}

function um(e, t, n) {
    var o = !1,
        r = jn,
        a = t.contextType;
    return typeof a == "object" && a !== null ? a = it(a) : (r = Ve(t) ? io : Te.current, o = t.contextTypes, a = (o = o != null) ? Jo(e, r) : jn), t = new t(n, a), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Hs, e.stateNode = t, t._reactInternals = e, o && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = r, e.__reactInternalMemoizedMaskedChildContext = a), t
}

function pu(e, t, n, o) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, o), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, o), t.state !== e && Hs.enqueueReplaceState(t, t.state, null)
}

function kl(e, t, n, o) {
    var r = e.stateNode;
    r.props = n, r.state = e.memoizedState, r.refs = {}, Tc(e);
    var a = t.contextType;
    typeof a == "object" && a !== null ? r.context = it(a) : (a = Ve(t) ? io : Te.current, r.context = Jo(e, a)), r.state = e.memoizedState, a = t.getDerivedStateFromProps, typeof a == "function" && (Nl(e, t, a, n), r.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof r.getSnapshotBeforeUpdate == "function" || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (t = r.state, typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount(), t !== r.state && Hs.enqueueReplaceState(r, r.state, null), ys(e, n, r, o), r.state = e.memoizedState), typeof r.componentDidMount == "function" && (e.flags |= 4194308)
}

function or(e, t) {
    try {
        var n = "",
            o = t;
        do n += nx(o), o = o.return; while (o);
        var r = n
    } catch (a) {
        r = `
Error generating stack: ` + a.message + `
` + a.stack
    }
    return {
        value: e,
        source: t,
        stack: r,
        digest: null
    }
}

function Bi(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ? ? null,
        digest: t ? ? null
    }
}

function bl(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var Av = typeof WeakMap == "function" ? WeakMap : Map;

function pm(e, t, n) {
    n = Qt(-1, n), n.tag = 3, n.payload = {
        element: null
    };
    var o = t.value;
    return n.callback = function() {
        Es || (Es = !0, Ll = o), bl(e, t)
    }, n
}

function fm(e, t, n) {
    n = Qt(-1, n), n.tag = 3;
    var o = e.type.getDerivedStateFromError;
    if (typeof o == "function") {
        var r = t.value;
        n.payload = function() {
            return o(r)
        }, n.callback = function() {
            bl(e, t)
        }
    }
    var a = e.stateNode;
    return a !== null && typeof a.componentDidCatch == "function" && (n.callback = function() {
        bl(e, t), typeof o != "function" && (An === null ? An = new Set([this]) : An.add(this));
        var s = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: s !== null ? s : ""
        })
    }), n
}

function fu(e, t, n) {
    var o = e.pingCache;
    if (o === null) {
        o = e.pingCache = new Av;
        var r = new Set;
        o.set(t, r)
    } else r = o.get(t), r === void 0 && (r = new Set, o.set(t, r));
    r.has(n) || (r.add(n), e = Vv.bind(null, e, t, n), t.then(e, e))
}

function mu(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
        e = e.return
    } while (e !== null);
    return null
}

function hu(e, t, n, o, r) {
    return e.mode & 1 ? (e.flags |= 65536, e.lanes = r, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Qt(-1, 1), t.tag = 2, Pn(n, t, 1))), n.lanes |= 1), e)
}
var Tv = Jt.ReactCurrentOwner,
    $e = !1;

function je(e, t, n, o) {
    t.child = e === null ? Uf(t, null, n, o) : tr(t, e.child, n, o)
}

function xu(e, t, n, o, r) {
    n = n.render;
    var a = t.ref;
    return Fo(t, r), o = _c(e, t, n, o, a, r), n = Mc(), e !== null && !$e ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~r, Xt(e, t, r)) : (ie && n && Ic(t), t.flags |= 1, je(e, t, o, r), t.child)
}

function vu(e, t, n, o, r) {
    if (e === null) {
        var a = n.type;
        return typeof a == "function" && !Qc(a) && a.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = a, mm(e, t, a, o, r)) : (e = Ja(n.type, null, o, t, t.mode, r), e.ref = t.ref, e.return = t, t.child = e)
    }
    if (a = e.child, !(e.lanes & r)) {
        var s = a.memoizedProps;
        if (n = n.compare, n = n !== null ? n : Qr, n(s, o) && e.ref === t.ref) return Xt(e, t, r)
    }
    return t.flags |= 1, e = Dn(a, o), e.ref = t.ref, e.return = t, t.child = e
}

function mm(e, t, n, o, r) {
    if (e !== null) {
        var a = e.memoizedProps;
        if (Qr(a, o) && e.ref === t.ref)
            if ($e = !1, t.pendingProps = o = a, (e.lanes & r) !== 0) e.flags & 131072 && ($e = !0);
            else return t.lanes = e.lanes, Xt(e, t, r)
    }
    return Pl(e, t, n, o, r)
}

function hm(e, t, n) {
    var o = t.pendingProps,
        r = o.children,
        a = e !== null ? e.memoizedState : null;
    if (o.mode === "hidden")
        if (!(t.mode & 1)) t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null
        }, ne(Oo, Ke), Ke |= n;
        else {
            if (!(n & 1073741824)) return e = a !== null ? a.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = {
                baseLanes: e,
                cachePool: null,
                transitions: null
            }, t.updateQueue = null, ne(Oo, Ke), Ke |= e, null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            }, o = a !== null ? a.baseLanes : n, ne(Oo, Ke), Ke |= o
        }
    else a !== null ? (o = a.baseLanes | n, t.memoizedState = null) : o = n, ne(Oo, Ke), Ke |= o;
    return je(e, t, r, n), t.child
}

function xm(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152)
}

function Pl(e, t, n, o, r) {
    var a = Ve(n) ? io : Te.current;
    return a = Jo(t, a), Fo(t, r), n = _c(e, t, n, o, a, r), o = Mc(), e !== null && !$e ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~r, Xt(e, t, r)) : (ie && o && Ic(t), t.flags |= 1, je(e, t, n, r), t.child)
}

function gu(e, t, n, o, r) {
    if (Ve(n)) {
        var a = !0;
        ms(t)
    } else a = !1;
    if (Fo(t, r), t.stateNode === null) Xa(e, t), um(t, n, o), kl(t, n, o, r), o = !0;
    else if (e === null) {
        var s = t.stateNode,
            i = t.memoizedProps;
        s.props = i;
        var l = s.context,
            c = n.contextType;
        typeof c == "object" && c !== null ? c = it(c) : (c = Ve(n) ? io : Te.current, c = Jo(t, c));
        var d = n.getDerivedStateFromProps,
            p = typeof d == "function" || typeof s.getSnapshotBeforeUpdate == "function";
        p || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (i !== o || l !== c) && pu(t, s, o, c), fn = !1;
        var m = t.memoizedState;
        s.state = m, ys(t, o, s, r), l = t.memoizedState, i !== o || m !== l || Ue.current || fn ? (typeof d == "function" && (Nl(t, n, d, o), l = t.memoizedState), (i = fn || uu(t, n, i, o, m, l, c)) ? (p || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = o, t.memoizedState = l), s.props = o, s.state = l, s.context = c, o = i) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), o = !1)
    } else {
        s = t.stateNode, Hf(e, t), i = t.memoizedProps, c = t.type === t.elementType ? i : mt(t.type, i), s.props = c, p = t.pendingProps, m = s.context, l = n.contextType, typeof l == "object" && l !== null ? l = it(l) : (l = Ve(n) ? io : Te.current, l = Jo(t, l));
        var u = n.getDerivedStateFromProps;
        (d = typeof u == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (i !== p || m !== l) && pu(t, s, o, l), fn = !1, m = t.memoizedState, s.state = m, ys(t, o, s, r);
        var C = t.memoizedState;
        i !== p || m !== C || Ue.current || fn ? (typeof u == "function" && (Nl(t, n, u, o), C = t.memoizedState), (c = fn || uu(t, n, c, o, m, C, l) || !1) ? (d || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(o, C, l), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(o, C, l)), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || i === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), t.memoizedProps = o, t.memoizedState = C), s.props = o, s.state = C, s.context = l, o = c) : (typeof s.componentDidUpdate != "function" || i === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), o = !1)
    }
    return Al(e, t, n, o, a, r)
}

function Al(e, t, n, o, r, a) {
    xm(e, t);
    var s = (t.flags & 128) !== 0;
    if (!o && !s) return r && ou(t, n, !1), Xt(e, t, a);
    o = t.stateNode, Tv.current = t;
    var i = s && typeof n.getDerivedStateFromError != "function" ? null : o.render();
    return t.flags |= 1, e !== null && s ? (t.child = tr(t, e.child, null, a), t.child = tr(t, null, i, a)) : je(e, t, i, a), t.memoizedState = o.state, r && ou(t, n, !0), t.child
}

function vm(e) {
    var t = e.stateNode;
    t.pendingContext ? nu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && nu(e, t.context, !1), Dc(e, t.containerInfo)
}

function yu(e, t, n, o, r) {
    return er(), Nc(r), t.flags |= 256, je(e, t, n, o), t.child
}
var Tl = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};

function Dl(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}

function gm(e, t, n) {
    var o = t.pendingProps,
        r = le.current,
        a = !1,
        s = (t.flags & 128) !== 0,
        i;
    if ((i = s) || (i = e !== null && e.memoizedState === null ? !1 : (r & 2) !== 0), i ? (a = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (r |= 1), ne(le, r & 1), e === null) return Il(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (s = o.children, e = o.fallback, a ? (o = t.mode, a = t.child, s = {
        mode: "hidden",
        children: s
    }, !(o & 1) && a !== null ? (a.childLanes = 0, a.pendingProps = s) : a = Ks(s, o, 0, null), e = so(e, o, n, null), a.return = t, e.return = t, a.sibling = e, t.child = a, t.child.memoizedState = Dl(n), t.memoizedState = Tl, e) : Fc(t, s));
    if (r = e.memoizedState, r !== null && (i = r.dehydrated, i !== null)) return Dv(e, t, s, o, i, r, n);
    if (a) {
        a = o.fallback, s = t.mode, r = e.child, i = r.sibling;
        var l = {
            mode: "hidden",
            children: o.children
        };
        return !(s & 1) && t.child !== r ? (o = t.child, o.childLanes = 0, o.pendingProps = l, t.deletions = null) : (o = Dn(r, l), o.subtreeFlags = r.subtreeFlags & 14680064), i !== null ? a = Dn(i, a) : (a = so(a, s, n, null), a.flags |= 2), a.return = t, o.return = t, o.sibling = a, t.child = o, o = a, a = t.child, s = e.child.memoizedState, s = s === null ? Dl(n) : {
            baseLanes: s.baseLanes | n,
            cachePool: null,
            transitions: s.transitions
        }, a.memoizedState = s, a.childLanes = e.childLanes & ~n, t.memoizedState = Tl, o
    }
    return a = e.child, e = a.sibling, o = Dn(a, {
        mode: "visible",
        children: o.children
    }), !(t.mode & 1) && (o.lanes = n), o.return = t, o.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = o, t.memoizedState = null, o
}

function Fc(e, t) {
    return t = Ks({
        mode: "visible",
        children: t
    }, e.mode, 0, null), t.return = e, e.child = t
}

function ja(e, t, n, o) {
    return o !== null && Nc(o), tr(t, e.child, null, n), e = Fc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e
}

function Dv(e, t, n, o, r, a, s) {
    if (n) return t.flags & 256 ? (t.flags &= -257, o = Bi(Error(T(422))), ja(e, t, s, o)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (a = o.fallback, r = t.mode, o = Ks({
        mode: "visible",
        children: o.children
    }, r, 0, null), a = so(a, r, s, null), a.flags |= 2, o.return = t, a.return = t, o.sibling = a, t.child = o, t.mode & 1 && tr(t, e.child, null, s), t.child.memoizedState = Dl(s), t.memoizedState = Tl, a);
    if (!(t.mode & 1)) return ja(e, t, s, null);
    if (r.data === "$!") {
        if (o = r.nextSibling && r.nextSibling.dataset, o) var i = o.dgst;
        return o = i, a = Error(T(419)), o = Bi(a, o, void 0), ja(e, t, s, o)
    }
    if (i = (s & e.childLanes) !== 0, $e || i) {
        if (o = we, o !== null) {
            switch (s & -s) {
                case 4:
                    r = 2;
                    break;
                case 16:
                    r = 8;
                    break;
                case 64:
                case 128:
                case 256:
                case 512:
                case 1024:
                case 2048:
                case 4096:
                case 8192:
                case 16384:
                case 32768:
                case 65536:
                case 131072:
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                case 67108864:
                    r = 32;
                    break;
                case 536870912:
                    r = 268435456;
                    break;
                default:
                    r = 0
            }
            r = r & (o.suspendedLanes | s) ? 0 : r, r !== 0 && r !== a.retryLane && (a.retryLane = r, Gt(e, r), Ct(o, e, r, -1))
        }
        return Wc(), o = Bi(Error(T(421))), ja(e, t, s, o)
    }
    return r.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Hv.bind(null, e), r._reactRetry = t, null) : (e = a.treeContext, Ge = bn(r.nextSibling), Xe = t, ie = !0, yt = null, e !== null && (ot[rt++] = Ht, ot[rt++] = Wt, ot[rt++] = lo, Ht = e.id, Wt = e.overflow, lo = t), t = Fc(t, o.children), t.flags |= 4096, t)
}

function wu(e, t, n) {
    e.lanes |= t;
    var o = e.alternate;
    o !== null && (o.lanes |= t), El(e.return, t, n)
}

function Fi(e, t, n, o, r) {
    var a = e.memoizedState;
    a === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: o,
        tail: n,
        tailMode: r
    } : (a.isBackwards = t, a.rendering = null, a.renderingStartTime = 0, a.last = o, a.tail = n, a.tailMode = r)
}

function ym(e, t, n) {
    var o = t.pendingProps,
        r = o.revealOrder,
        a = o.tail;
    if (je(e, t, o.children, n), o = le.current, o & 2) o = o & 1 | 2, t.flags |= 128;
    else {
        if (e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
            if (e.tag === 13) e.memoizedState !== null && wu(e, n, t);
            else if (e.tag === 19) wu(e, n, t);
            else if (e.child !== null) {
                e.child.return = e, e = e.child;
                continue
            }
            if (e === t) break e;
            for (; e.sibling === null;) {
                if (e.return === null || e.return === t) break e;
                e = e.return
            }
            e.sibling.return = e.return, e = e.sibling
        }
        o &= 1
    }
    if (ne(le, o), !(t.mode & 1)) t.memoizedState = null;
    else switch (r) {
        case "forwards":
            for (n = t.child, r = null; n !== null;) e = n.alternate, e !== null && ws(e) === null && (r = n), n = n.sibling;
            n = r, n === null ? (r = t.child, t.child = null) : (r = n.sibling, n.sibling = null), Fi(t, !1, r, n, a);
            break;
        case "backwards":
            for (n = null, r = t.child, t.child = null; r !== null;) {
                if (e = r.alternate, e !== null && ws(e) === null) {
                    t.child = r;
                    break
                }
                e = r.sibling, r.sibling = n, n = r, r = e
            }
            Fi(t, !0, n, null, a);
            break;
        case "together":
            Fi(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
    }
    return t.child
}

function Xa(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2)
}

function Xt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), uo |= t.lanes, !(n & t.childLanes)) return null;
    if (e !== null && t.child !== e.child) throw Error(T(153));
    if (t.child !== null) {
        for (e = t.child, n = Dn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Dn(e, e.pendingProps), n.return = t;
        n.sibling = null
    }
    return t.child
}

function Rv(e, t, n) {
    switch (t.tag) {
        case 3:
            vm(t), er();
            break;
        case 5:
            Wf(t);
            break;
        case 1:
            Ve(t.type) && ms(t);
            break;
        case 4:
            Dc(t, t.stateNode.containerInfo);
            break;
        case 10:
            var o = t.type._context,
                r = t.memoizedProps.value;
            ne(vs, o._currentValue), o._currentValue = r;
            break;
        case 13:
            if (o = t.memoizedState, o !== null) return o.dehydrated !== null ? (ne(le, le.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? gm(e, t, n) : (ne(le, le.current & 1), e = Xt(e, t, n), e !== null ? e.sibling : null);
            ne(le, le.current & 1);
            break;
        case 19:
            if (o = (n & t.childLanes) !== 0, e.flags & 128) {
                if (o) return ym(e, t, n);
                t.flags |= 128
            }
            if (r = t.memoizedState, r !== null && (r.rendering = null, r.tail = null, r.lastEffect = null), ne(le, le.current), o) break;
            return null;
        case 22:
        case 23:
            return t.lanes = 0, hm(e, t, n)
    }
    return Xt(e, t, n)
}
var wm, Rl, Cm, Sm;
wm = function(e, t) {
    for (var n = t.child; n !== null;) {
        if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n, n = n.child;
            continue
        }
        if (n === t) break;
        for (; n.sibling === null;) {
            if (n.return === null || n.return === t) return;
            n = n.return
        }
        n.sibling.return = n.return, n = n.sibling
    }
};
Rl = function() {};
Cm = function(e, t, n, o) {
    var r = e.memoizedProps;
    if (r !== o) {
        e = t.stateNode, Zn(Ot.current);
        var a = null;
        switch (n) {
            case "input":
                r = el(e, r), o = el(e, o), a = [];
                break;
            case "select":
                r = de({}, r, {
                    value: void 0
                }), o = de({}, o, {
                    value: void 0
                }), a = [];
                break;
            case "textarea":
                r = ol(e, r), o = ol(e, o), a = [];
                break;
            default:
                typeof r.onClick != "function" && typeof o.onClick == "function" && (e.onclick = ps)
        }
        al(n, o);
        var s;
        n = null;
        for (c in r)
            if (!o.hasOwnProperty(c) && r.hasOwnProperty(c) && r[c] != null)
                if (c === "style") {
                    var i = r[c];
                    for (s in i) i.hasOwnProperty(s) && (n || (n = {}), n[s] = "")
                } else c !== "dangerouslySetInnerHTML" && c !== "children" && c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (Fr.hasOwnProperty(c) ? a || (a = []) : (a = a || []).push(c, null));
        for (c in o) {
            var l = o[c];
            if (i = r != null ? r[c] : void 0, o.hasOwnProperty(c) && l !== i && (l != null || i != null))
                if (c === "style")
                    if (i) {
                        for (s in i) !i.hasOwnProperty(s) || l && l.hasOwnProperty(s) || (n || (n = {}), n[s] = "");
                        for (s in l) l.hasOwnProperty(s) && i[s] !== l[s] && (n || (n = {}), n[s] = l[s])
                    } else n || (a || (a = []), a.push(c, n)), n = l;
            else c === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0, i = i ? i.__html : void 0, l != null && i !== l && (a = a || []).push(c, l)) : c === "children" ? typeof l != "string" && typeof l != "number" || (a = a || []).push(c, "" + l) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && (Fr.hasOwnProperty(c) ? (l != null && c === "onScroll" && re("scroll", e), a || i === l || (a = [])) : (a = a || []).push(c, l))
        }
        n && (a = a || []).push("style", n);
        var c = a;
        (t.updateQueue = c) && (t.flags |= 4)
    }
};
Sm = function(e, t, n, o) {
    n !== o && (t.flags |= 4)
};

function Cr(e, t) {
    if (!ie) switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
            n === null ? e.tail = null : n.sibling = null;
            break;
        case "collapsed":
            n = e.tail;
            for (var o = null; n !== null;) n.alternate !== null && (o = n), n = n.sibling;
            o === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : o.sibling = null
    }
}

function be(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        o = 0;
    if (t)
        for (var r = e.child; r !== null;) n |= r.lanes | r.childLanes, o |= r.subtreeFlags & 14680064, o |= r.flags & 14680064, r.return = e, r = r.sibling;
    else
        for (r = e.child; r !== null;) n |= r.lanes | r.childLanes, o |= r.subtreeFlags, o |= r.flags, r.return = e, r = r.sibling;
    return e.subtreeFlags |= o, e.childLanes = n, t
}

function jv(e, t, n) {
    var o = t.pendingProps;
    switch (Ec(t), t.tag) {
        case 2:
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return be(t), null;
        case 1:
            return Ve(t.type) && fs(), be(t), null;
        case 3:
            return o = t.stateNode, nr(), ae(Ue), ae(Te), jc(), o.pendingContext && (o.context = o.pendingContext, o.pendingContext = null), (e === null || e.child === null) && (Da(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, yt !== null && (zl(yt), yt = null))), Rl(e, t), be(t), null;
        case 5:
            Rc(t);
            var r = Zn(qr.current);
            if (n = t.type, e !== null && t.stateNode != null) Cm(e, t, n, o, r), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
            else {
                if (!o) {
                    if (t.stateNode === null) throw Error(T(166));
                    return be(t), null
                }
                if (e = Zn(Ot.current), Da(t)) {
                    o = t.stateNode, n = t.type;
                    var a = t.memoizedProps;
                    switch (o[Dt] = t, o[Gr] = a, e = (t.mode & 1) !== 0, n) {
                        case "dialog":
                            re("cancel", o), re("close", o);
                            break;
                        case "iframe":
                        case "object":
                        case "embed":
                            re("load", o);
                            break;
                        case "video":
                        case "audio":
                            for (r = 0; r < Pr.length; r++) re(Pr[r], o);
                            break;
                        case "source":
                            re("error", o);
                            break;
                        case "img":
                        case "image":
                        case "link":
                            re("error", o), re("load", o);
                            break;
                        case "details":
                            re("toggle", o);
                            break;
                        case "input":
                            Ad(o, a), re("invalid", o);
                            break;
                        case "select":
                            o._wrapperState = {
                                wasMultiple: !!a.multiple
                            }, re("invalid", o);
                            break;
                        case "textarea":
                            Dd(o, a), re("invalid", o)
                    }
                    al(n, a), r = null;
                    for (var s in a)
                        if (a.hasOwnProperty(s)) {
                            var i = a[s];
                            s === "children" ? typeof i == "string" ? o.textContent !== i && (a.suppressHydrationWarning !== !0 && Ta(o.textContent, i, e), r = ["children", i]) : typeof i == "number" && o.textContent !== "" + i && (a.suppressHydrationWarning !== !0 && Ta(o.textContent, i, e), r = ["children", "" + i]) : Fr.hasOwnProperty(s) && i != null && s === "onScroll" && re("scroll", o)
                        }
                    switch (n) {
                        case "input":
                            Sa(o), Td(o, a, !0);
                            break;
                        case "textarea":
                            Sa(o), Rd(o);
                            break;
                        case "select":
                        case "option":
                            break;
                        default:
                            typeof a.onClick == "function" && (o.onclick = ps)
                    }
                    o = r, t.updateQueue = o, o !== null && (t.flags |= 4)
                } else {
                    s = r.nodeType === 9 ? r : r.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Gp(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = s.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof o.is == "string" ? e = s.createElement(n, {
                        is: o.is
                    }) : (e = s.createElement(n), n === "select" && (s = e, o.multiple ? s.multiple = !0 : o.size && (s.size = o.size))) : e = s.createElementNS(e, n), e[Dt] = t, e[Gr] = o, wm(e, t, !1, !1), t.stateNode = e;
                    e: {
                        switch (s = sl(n, o), n) {
                            case "dialog":
                                re("cancel", e), re("close", e), r = o;
                                break;
                            case "iframe":
                            case "object":
                            case "embed":
                                re("load", e), r = o;
                                break;
                            case "video":
                            case "audio":
                                for (r = 0; r < Pr.length; r++) re(Pr[r], e);
                                r = o;
                                break;
                            case "source":
                                re("error", e), r = o;
                                break;
                            case "img":
                            case "image":
                            case "link":
                                re("error", e), re("load", e), r = o;
                                break;
                            case "details":
                                re("toggle", e), r = o;
                                break;
                            case "input":
                                Ad(e, o), r = el(e, o), re("invalid", e);
                                break;
                            case "option":
                                r = o;
                                break;
                            case "select":
                                e._wrapperState = {
                                    wasMultiple: !!o.multiple
                                }, r = de({}, o, {
                                    value: void 0
                                }), re("invalid", e);
                                break;
                            case "textarea":
                                Dd(e, o), r = ol(e, o), re("invalid", e);
                                break;
                            default:
                                r = o
                        }
                        al(n, r),
                        i = r;
                        for (a in i)
                            if (i.hasOwnProperty(a)) {
                                var l = i[a];
                                a === "style" ? Zp(e, l) : a === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0, l != null && Xp(e, l)) : a === "children" ? typeof l == "string" ? (n !== "textarea" || l !== "") && zr(e, l) : typeof l == "number" && zr(e, "" + l) : a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && a !== "autoFocus" && (Fr.hasOwnProperty(a) ? l != null && a === "onScroll" && re("scroll", e) : l != null && cc(e, a, l, s))
                            }
                        switch (n) {
                            case "input":
                                Sa(e), Td(e, o, !1);
                                break;
                            case "textarea":
                                Sa(e), Rd(e);
                                break;
                            case "option":
                                o.value != null && e.setAttribute("value", "" + Rn(o.value));
                                break;
                            case "select":
                                e.multiple = !!o.multiple, a = o.value, a != null ? _o(e, !!o.multiple, a, !1) : o.defaultValue != null && _o(e, !!o.multiple, o.defaultValue, !0);
                                break;
                            default:
                                typeof r.onClick == "function" && (e.onclick = ps)
                        }
                        switch (n) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                o = !!o.autoFocus;
                                break e;
                            case "img":
                                o = !0;
                                break e;
                            default:
                                o = !1
                        }
                    }
                    o && (t.flags |= 4)
                }
                t.ref !== null && (t.flags |= 512, t.flags |= 2097152)
            }
            return be(t), null;
        case 6:
            if (e && t.stateNode != null) Sm(e, t, e.memoizedProps, o);
            else {
                if (typeof o != "string" && t.stateNode === null) throw Error(T(166));
                if (n = Zn(qr.current), Zn(Ot.current), Da(t)) {
                    if (o = t.stateNode, n = t.memoizedProps, o[Dt] = t, (a = o.nodeValue !== n) && (e = Xe, e !== null)) switch (e.tag) {
                        case 3:
                            Ta(o.nodeValue, n, (e.mode & 1) !== 0);
                            break;
                        case 5:
                            e.memoizedProps.suppressHydrationWarning !== !0 && Ta(o.nodeValue, n, (e.mode & 1) !== 0)
                    }
                    a && (t.flags |= 4)
                } else o = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(o), o[Dt] = t, t.stateNode = o
            }
            return be(t), null;
        case 13:
            if (ae(le), o = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                if (ie && Ge !== null && t.mode & 1 && !(t.flags & 128)) zf(), er(), t.flags |= 98560, a = !1;
                else if (a = Da(t), o !== null && o.dehydrated !== null) {
                    if (e === null) {
                        if (!a) throw Error(T(318));
                        if (a = t.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(T(317));
                        a[Dt] = t
                    } else er(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
                    be(t), a = !1
                } else yt !== null && (zl(yt), yt = null), a = !0;
                if (!a) return t.flags & 65536 ? t : null
            }
            return t.flags & 128 ? (t.lanes = n, t) : (o = o !== null, o !== (e !== null && e.memoizedState !== null) && o && (t.child.flags |= 8192, t.mode & 1 && (e === null || le.current & 1 ? ge === 0 && (ge = 3) : Wc())), t.updateQueue !== null && (t.flags |= 4), be(t), null);
        case 4:
            return nr(), Rl(e, t), e === null && Kr(t.stateNode.containerInfo), be(t), null;
        case 10:
            return Pc(t.type._context), be(t), null;
        case 17:
            return Ve(t.type) && fs(), be(t), null;
        case 19:
            if (ae(le), a = t.memoizedState, a === null) return be(t), null;
            if (o = (t.flags & 128) !== 0, s = a.rendering, s === null)
                if (o) Cr(a, !1);
                else {
                    if (ge !== 0 || e !== null && e.flags & 128)
                        for (e = t.child; e !== null;) {
                            if (s = ws(e), s !== null) {
                                for (t.flags |= 128, Cr(a, !1), o = s.updateQueue, o !== null && (t.updateQueue = o, t.flags |= 4), t.subtreeFlags = 0, o = n, n = t.child; n !== null;) a = n, e = o, a.flags &= 14680066, s = a.alternate, s === null ? (a.childLanes = 0, a.lanes = e, a.child = null, a.subtreeFlags = 0, a.memoizedProps = null, a.memoizedState = null, a.updateQueue = null, a.dependencies = null, a.stateNode = null) : (a.childLanes = s.childLanes, a.lanes = s.lanes, a.child = s.child, a.subtreeFlags = 0, a.deletions = null, a.memoizedProps = s.memoizedProps, a.memoizedState = s.memoizedState, a.updateQueue = s.updateQueue, a.type = s.type, e = s.dependencies, a.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }), n = n.sibling;
                                return ne(le, le.current & 1 | 2), t.child
                            }
                            e = e.sibling
                        }
                    a.tail !== null && fe() > rr && (t.flags |= 128, o = !0, Cr(a, !1), t.lanes = 4194304)
                }
            else {
                if (!o)
                    if (e = ws(s), e !== null) {
                        if (t.flags |= 128, o = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Cr(a, !0), a.tail === null && a.tailMode === "hidden" && !s.alternate && !ie) return be(t), null
                    } else 2 * fe() - a.renderingStartTime > rr && n !== 1073741824 && (t.flags |= 128, o = !0, Cr(a, !1), t.lanes = 4194304);
                a.isBackwards ? (s.sibling = t.child, t.child = s) : (n = a.last, n !== null ? n.sibling = s : t.child = s, a.last = s)
            }
            return a.tail !== null ? (t = a.tail, a.rendering = t, a.tail = t.sibling, a.renderingStartTime = fe(), t.sibling = null, n = le.current, ne(le, o ? n & 1 | 2 : n & 1), t) : (be(t), null);
        case 22:
        case 23:
            return Hc(), o = t.memoizedState !== null, e !== null && e.memoizedState !== null !== o && (t.flags |= 8192), o && t.mode & 1 ? Ke & 1073741824 && (be(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : be(t), null;
        case 24:
            return null;
        case 25:
            return null
    }
    throw Error(T(156, t.tag))
}

function Ov(e, t) {
    switch (Ec(t), t.tag) {
        case 1:
            return Ve(t.type) && fs(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 3:
            return nr(), ae(Ue), ae(Te), jc(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
        case 5:
            return Rc(t), null;
        case 13:
            if (ae(le), e = t.memoizedState, e !== null && e.dehydrated !== null) {
                if (t.alternate === null) throw Error(T(340));
                er()
            }
            return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 19:
            return ae(le), null;
        case 4:
            return nr(), null;
        case 10:
            return Pc(t.type._context), null;
        case 22:
        case 23:
            return Hc(), null;
        case 24:
            return null;
        default:
            return null
    }
}
var Oa = !1,
    Ae = !1,
    _v = typeof WeakSet == "function" ? WeakSet : Set,
    M = null;

function jo(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function") try {
            n(null)
        } catch (o) {
            pe(e, t, o)
        } else n.current = null
}

function jl(e, t, n) {
    try {
        n()
    } catch (o) {
        pe(e, t, o)
    }
}
var Cu = !1;

function Mv(e, t) {
    if (xl = cs, e = bf(), Sc(e)) {
        if ("selectionStart" in e) var n = {
            start: e.selectionStart,
            end: e.selectionEnd
        };
        else e: {
            n = (n = e.ownerDocument) && n.defaultView || window;
            var o = n.getSelection && n.getSelection();
            if (o && o.rangeCount !== 0) {
                n = o.anchorNode;
                var r = o.anchorOffset,
                    a = o.focusNode;
                o = o.focusOffset;
                try {
                    n.nodeType, a.nodeType
                } catch {
                    n = null;
                    break e
                }
                var s = 0,
                    i = -1,
                    l = -1,
                    c = 0,
                    d = 0,
                    p = e,
                    m = null;
                t: for (;;) {
                    for (var u; p !== n || r !== 0 && p.nodeType !== 3 || (i = s + r), p !== a || o !== 0 && p.nodeType !== 3 || (l = s + o), p.nodeType === 3 && (s += p.nodeValue.length), (u = p.firstChild) !== null;) m = p, p = u;
                    for (;;) {
                        if (p === e) break t;
                        if (m === n && ++c === r && (i = s), m === a && ++d === o && (l = s), (u = p.nextSibling) !== null) break;
                        p = m, m = p.parentNode
                    }
                    p = u
                }
                n = i === -1 || l === -1 ? null : {
                    start: i,
                    end: l
                }
            } else n = null
        }
        n = n || {
            start: 0,
            end: 0
        }
    } else n = null;
    for (vl = {
            focusedElem: e,
            selectionRange: n
        }, cs = !1, M = t; M !== null;)
        if (t = M, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, M = e;
        else
            for (; M !== null;) {
                t = M;
                try {
                    var C = t.alternate;
                    if (t.flags & 1024) switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (C !== null) {
                                var v = C.memoizedProps,
                                    y = C.memoizedState,
                                    h = t.stateNode,
                                    f = h.getSnapshotBeforeUpdate(t.elementType === t.type ? v : mt(t.type, v), y);
                                h.__reactInternalSnapshotBeforeUpdate = f
                            }
                            break;
                        case 3:
                            var x = t.stateNode.containerInfo;
                            x.nodeType === 1 ? x.textContent = "" : x.nodeType === 9 && x.documentElement && x.removeChild(x.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(T(163))
                    }
                } catch (S) {
                    pe(t, t.return, S)
                }
                if (e = t.sibling, e !== null) {
                    e.return = t.return, M = e;
                    break
                }
                M = t.return
            }
    return C = Cu, Cu = !1, C
}

function _r(e, t, n) {
    var o = t.updateQueue;
    if (o = o !== null ? o.lastEffect : null, o !== null) {
        var r = o = o.next;
        do {
            if ((r.tag & e) === e) {
                var a = r.destroy;
                r.destroy = void 0, a !== void 0 && jl(t, n, a)
            }
            r = r.next
        } while (r !== o)
    }
}

function Ws(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var o = n.create;
                n.destroy = o()
            }
            n = n.next
        } while (n !== t)
    }
}

function Ol(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
            case 5:
                e = n;
                break;
            default:
                e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}

function Im(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Im(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Dt], delete t[Gr], delete t[wl], delete t[gv], delete t[yv])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null
}

function Em(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}

function Su(e) {
    e: for (;;) {
        for (; e.sibling === null;) {
            if (e.return === null || Em(e.return)) return null;
            e = e.return
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
            if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
            e.child.return = e, e = e.child
        }
        if (!(e.flags & 2)) return e.stateNode
    }
}

function _l(e, t, n) {
    var o = e.tag;
    if (o === 5 || o === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = ps));
    else if (o !== 4 && (e = e.child, e !== null))
        for (_l(e, t, n), e = e.sibling; e !== null;) _l(e, t, n), e = e.sibling
}

function Ml(e, t, n) {
    var o = e.tag;
    if (o === 5 || o === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (o !== 4 && (e = e.child, e !== null))
        for (Ml(e, t, n), e = e.sibling; e !== null;) Ml(e, t, n), e = e.sibling
}
var Ce = null,
    gt = !1;

function sn(e, t, n) {
    for (n = n.child; n !== null;) Nm(e, t, n), n = n.sibling
}

function Nm(e, t, n) {
    if (jt && typeof jt.onCommitFiberUnmount == "function") try {
        jt.onCommitFiberUnmount(Ls, n)
    } catch {}
    switch (n.tag) {
        case 5:
            Ae || jo(n, t);
        case 6:
            var o = Ce,
                r = gt;
            Ce = null, sn(e, t, n), Ce = o, gt = r, Ce !== null && (gt ? (e = Ce, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ce.removeChild(n.stateNode));
            break;
        case 18:
            Ce !== null && (gt ? (e = Ce, n = n.stateNode, e.nodeType === 8 ? Ri(e.parentNode, n) : e.nodeType === 1 && Ri(e, n), Hr(e)) : Ri(Ce, n.stateNode));
            break;
        case 4:
            o = Ce, r = gt, Ce = n.stateNode.containerInfo, gt = !0, sn(e, t, n), Ce = o, gt = r;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            if (!Ae && (o = n.updateQueue, o !== null && (o = o.lastEffect, o !== null))) {
                r = o = o.next;
                do {
                    var a = r,
                        s = a.destroy;
                    a = a.tag, s !== void 0 && (a & 2 || a & 4) && jl(n, t, s), r = r.next
                } while (r !== o)
            }
            sn(e, t, n);
            break;
        case 1:
            if (!Ae && (jo(n, t), o = n.stateNode, typeof o.componentWillUnmount == "function")) try {
                o.props = n.memoizedProps, o.state = n.memoizedState, o.componentWillUnmount()
            } catch (i) {
                pe(n, t, i)
            }
            sn(e, t, n);
            break;
        case 21:
            sn(e, t, n);
            break;
        case 22:
            n.mode & 1 ? (Ae = (o = Ae) || n.memoizedState !== null, sn(e, t, n), Ae = o) : sn(e, t, n);
            break;
        default:
            sn(e, t, n)
    }
}

function Iu(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new _v), t.forEach(function(o) {
            var r = Wv.bind(null, e, o);
            n.has(o) || (n.add(o), o.then(r, r))
        })
    }
}

function pt(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var o = 0; o < n.length; o++) {
            var r = n[o];
            try {
                var a = e,
                    s = t,
                    i = s;
                e: for (; i !== null;) {
                    switch (i.tag) {
                        case 5:
                            Ce = i.stateNode, gt = !1;
                            break e;
                        case 3:
                            Ce = i.stateNode.containerInfo, gt = !0;
                            break e;
                        case 4:
                            Ce = i.stateNode.containerInfo, gt = !0;
                            break e
                    }
                    i = i.return
                }
                if (Ce === null) throw Error(T(160));
                Nm(a, s, r), Ce = null, gt = !1;
                var l = r.alternate;
                l !== null && (l.return = null), r.return = null
            } catch (c) {
                pe(r, t, c)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null;) km(t, e), t = t.sibling
}

function km(e, t) {
    var n = e.alternate,
        o = e.flags;
    switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            if (pt(t, e), kt(e), o & 4) {
                try {
                    _r(3, e, e.return), Ws(3, e)
                } catch (v) {
                    pe(e, e.return, v)
                }
                try {
                    _r(5, e, e.return)
                } catch (v) {
                    pe(e, e.return, v)
                }
            }
            break;
        case 1:
            pt(t, e), kt(e), o & 512 && n !== null && jo(n, n.return);
            break;
        case 5:
            if (pt(t, e), kt(e), o & 512 && n !== null && jo(n, n.return), e.flags & 32) {
                var r = e.stateNode;
                try {
                    zr(r, "")
                } catch (v) {
                    pe(e, e.return, v)
                }
            }
            if (o & 4 && (r = e.stateNode, r != null)) {
                var a = e.memoizedProps,
                    s = n !== null ? n.memoizedProps : a,
                    i = e.type,
                    l = e.updateQueue;
                if (e.updateQueue = null, l !== null) try {
                    i === "input" && a.type === "radio" && a.name != null && Kp(r, a), sl(i, s);
                    var c = sl(i, a);
                    for (s = 0; s < l.length; s += 2) {
                        var d = l[s],
                            p = l[s + 1];
                        d === "style" ? Zp(r, p) : d === "dangerouslySetInnerHTML" ? Xp(r, p) : d === "children" ? zr(r, p) : cc(r, d, p, c)
                    }
                    switch (i) {
                        case "input":
                            tl(r, a);
                            break;
                        case "textarea":
                            Yp(r, a);
                            break;
                        case "select":
                            var m = r._wrapperState.wasMultiple;
                            r._wrapperState.wasMultiple = !!a.multiple;
                            var u = a.value;
                            u != null ? _o(r, !!a.multiple, u, !1) : m !== !!a.multiple && (a.defaultValue != null ? _o(r, !!a.multiple, a.defaultValue, !0) : _o(r, !!a.multiple, a.multiple ? [] : "", !1))
                    }
                    r[Gr] = a
                } catch (v) {
                    pe(e, e.return, v)
                }
            }
            break;
        case 6:
            if (pt(t, e), kt(e), o & 4) {
                if (e.stateNode === null) throw Error(T(162));
                r = e.stateNode, a = e.memoizedProps;
                try {
                    r.nodeValue = a
                } catch (v) {
                    pe(e, e.return, v)
                }
            }
            break;
        case 3:
            if (pt(t, e), kt(e), o & 4 && n !== null && n.memoizedState.isDehydrated) try {
                Hr(t.containerInfo)
            } catch (v) {
                pe(e, e.return, v)
            }
            break;
        case 4:
            pt(t, e), kt(e);
            break;
        case 13:
            pt(t, e), kt(e), r = e.child, r.flags & 8192 && (a = r.memoizedState !== null, r.stateNode.isHidden = a, !a || r.alternate !== null && r.alternate.memoizedState !== null || (Uc = fe())), o & 4 && Iu(e);
            break;
        case 22:
            if (d = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ae = (c = Ae) || d, pt(t, e), Ae = c) : pt(t, e), kt(e), o & 8192) {
                if (c = e.memoizedState !== null, (e.stateNode.isHidden = c) && !d && e.mode & 1)
                    for (M = e, d = e.child; d !== null;) {
                        for (p = M = d; M !== null;) {
                            switch (m = M, u = m.child, m.tag) {
                                case 0:
                                case 11:
                                case 14:
                                case 15:
                                    _r(4, m, m.return);
                                    break;
                                case 1:
                                    jo(m, m.return);
                                    var C = m.stateNode;
                                    if (typeof C.componentWillUnmount == "function") {
                                        o = m, n = m.return;
                                        try {
                                            t = o, C.props = t.memoizedProps, C.state = t.memoizedState, C.componentWillUnmount()
                                        } catch (v) {
                                            pe(o, n, v)
                                        }
                                    }
                                    break;
                                case 5:
                                    jo(m, m.return);
                                    break;
                                case 22:
                                    if (m.memoizedState !== null) {
                                        Nu(p);
                                        continue
                                    }
                            }
                            u !== null ? (u.return = m, M = u) : Nu(p)
                        }
                        d = d.sibling
                    }
                e: for (d = null, p = e;;) {
                    if (p.tag === 5) {
                        if (d === null) {
                            d = p;
                            try {
                                r = p.stateNode, c ? (a = r.style, typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none") : (i = p.stateNode, l = p.memoizedProps.style, s = l != null && l.hasOwnProperty("display") ? l.display : null, i.style.display = qp("display", s))
                            } catch (v) {
                                pe(e, e.return, v)
                            }
                        }
                    } else if (p.tag === 6) {
                        if (d === null) try {
                            p.stateNode.nodeValue = c ? "" : p.memoizedProps
                        } catch (v) {
                            pe(e, e.return, v)
                        }
                    } else if ((p.tag !== 22 && p.tag !== 23 || p.memoizedState === null || p === e) && p.child !== null) {
                        p.child.return = p, p = p.child;
                        continue
                    }
                    if (p === e) break e;
                    for (; p.sibling === null;) {
                        if (p.return === null || p.return === e) break e;
                        d === p && (d = null), p = p.return
                    }
                    d === p && (d = null), p.sibling.return = p.return, p = p.sibling
                }
            }
            break;
        case 19:
            pt(t, e), kt(e), o & 4 && Iu(e);
            break;
        case 21:
            break;
        default:
            pt(t, e), kt(e)
    }
}

function kt(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null;) {
                    if (Em(n)) {
                        var o = n;
                        break e
                    }
                    n = n.return
                }
                throw Error(T(160))
            }
            switch (o.tag) {
                case 5:
                    var r = o.stateNode;
                    o.flags & 32 && (zr(r, ""), o.flags &= -33);
                    var a = Su(e);
                    Ml(e, a, r);
                    break;
                case 3:
                case 4:
                    var s = o.stateNode.containerInfo,
                        i = Su(e);
                    _l(e, i, s);
                    break;
                default:
                    throw Error(T(161))
            }
        }
        catch (l) {
            pe(e, e.return, l)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}

function Lv(e, t, n) {
    M = e, bm(e)
}

function bm(e, t, n) {
    for (var o = (e.mode & 1) !== 0; M !== null;) {
        var r = M,
            a = r.child;
        if (r.tag === 22 && o) {
            var s = r.memoizedState !== null || Oa;
            if (!s) {
                var i = r.alternate,
                    l = i !== null && i.memoizedState !== null || Ae;
                i = Oa;
                var c = Ae;
                if (Oa = s, (Ae = l) && !c)
                    for (M = r; M !== null;) s = M, l = s.child, s.tag === 22 && s.memoizedState !== null ? ku(r) : l !== null ? (l.return = s, M = l) : ku(r);
                for (; a !== null;) M = a, bm(a), a = a.sibling;
                M = r, Oa = i, Ae = c
            }
            Eu(e)
        } else r.subtreeFlags & 8772 && a !== null ? (a.return = r, M = a) : Eu(e)
    }
}

function Eu(e) {
    for (; M !== null;) {
        var t = M;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772) switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Ae || Ws(5, t);
                        break;
                    case 1:
                        var o = t.stateNode;
                        if (t.flags & 4 && !Ae)
                            if (n === null) o.componentDidMount();
                            else {
                                var r = t.elementType === t.type ? n.memoizedProps : mt(t.type, n.memoizedProps);
                                o.componentDidUpdate(r, n.memoizedState, o.__reactInternalSnapshotBeforeUpdate)
                            }
                        var a = t.updateQueue;
                        a !== null && lu(t, a, o);
                        break;
                    case 3:
                        var s = t.updateQueue;
                        if (s !== null) {
                            if (n = null, t.child !== null) switch (t.child.tag) {
                                case 5:
                                    n = t.child.stateNode;
                                    break;
                                case 1:
                                    n = t.child.stateNode
                            }
                            lu(t, s, n)
                        }
                        break;
                    case 5:
                        var i = t.stateNode;
                        if (n === null && t.flags & 4) {
                            n = i;
                            var l = t.memoizedProps;
                            switch (t.type) {
                                case "button":
                                case "input":
                                case "select":
                                case "textarea":
                                    l.autoFocus && n.focus();
                                    break;
                                case "img":
                                    l.src && (n.src = l.src)
                            }
                        }
                        break;
                    case 6:
                        break;
                    case 4:
                        break;
                    case 12:
                        break;
                    case 13:
                        if (t.memoizedState === null) {
                            var c = t.alternate;
                            if (c !== null) {
                                var d = c.memoizedState;
                                if (d !== null) {
                                    var p = d.dehydrated;
                                    p !== null && Hr(p)
                                }
                            }
                        }
                        break;
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                        break;
                    default:
                        throw Error(T(163))
                }
                Ae || t.flags & 512 && Ol(t)
            } catch (m) {
                pe(t, t.return, m)
            }
        }
        if (t === e) {
            M = null;
            break
        }
        if (n = t.sibling, n !== null) {
            n.return = t.return, M = n;
            break
        }
        M = t.return
    }
}

function Nu(e) {
    for (; M !== null;) {
        var t = M;
        if (t === e) {
            M = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return, M = n;
            break
        }
        M = t.return
    }
}

function ku(e) {
    for (; M !== null;) {
        var t = M;
        try {
            switch (t.tag) {
                case 0:
                case 11:
                case 15:
                    var n = t.return;
                    try {
                        Ws(4, t)
                    } catch (l) {
                        pe(t, n, l)
                    }
                    break;
                case 1:
                    var o = t.stateNode;
                    if (typeof o.componentDidMount == "function") {
                        var r = t.return;
                        try {
                            o.componentDidMount()
                        } catch (l) {
                            pe(t, r, l)
                        }
                    }
                    var a = t.return;
                    try {
                        Ol(t)
                    } catch (l) {
                        pe(t, a, l)
                    }
                    break;
                case 5:
                    var s = t.return;
                    try {
                        Ol(t)
                    } catch (l) {
                        pe(t, s, l)
                    }
            }
        } catch (l) {
            pe(t, t.return, l)
        }
        if (t === e) {
            M = null;
            break
        }
        var i = t.sibling;
        if (i !== null) {
            i.return = t.return, M = i;
            break
        }
        M = t.return
    }
}
var Bv = Math.ceil,
    Is = Jt.ReactCurrentDispatcher,
    zc = Jt.ReactCurrentOwner,
    st = Jt.ReactCurrentBatchConfig,
    q = 0,
    we = null,
    he = null,
    Se = 0,
    Ke = 0,
    Oo = Fn(0),
    ge = 0,
    ta = null,
    uo = 0,
    Qs = 0,
    $c = 0,
    Mr = null,
    ze = null,
    Uc = 0,
    rr = 1 / 0,
    $t = null,
    Es = !1,
    Ll = null,
    An = null,
    _a = !1,
    Sn = null,
    Ns = 0,
    Lr = 0,
    Bl = null,
    qa = -1,
    Za = 0;

function _e() {
    return q & 6 ? fe() : qa !== -1 ? qa : qa = fe()
}

function Tn(e) {
    return e.mode & 1 ? q & 2 && Se !== 0 ? Se & -Se : Cv.transition !== null ? (Za === 0 && (Za = uf()), Za) : (e = ee, e !== 0 || (e = window.event, e = e === void 0 ? 16 : gf(e.type)), e) : 1
}

function Ct(e, t, n, o) {
    if (50 < Lr) throw Lr = 0, Bl = null, Error(T(185));
    ca(e, n, o), (!(q & 2) || e !== we) && (e === we && (!(q & 2) && (Qs |= n), ge === 4 && hn(e, Se)), He(e, o), n === 1 && q === 0 && !(t.mode & 1) && (rr = fe() + 500, Us && zn()))
}

function He(e, t) {
    var n = e.callbackNode;
    Cx(e, t);
    var o = ls(e, e === we ? Se : 0);
    if (o === 0) n !== null && _d(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = o & -o, e.callbackPriority !== t) {
        if (n != null && _d(n), t === 1) e.tag === 0 ? wv(bu.bind(null, e)) : Lf(bu.bind(null, e)), xv(function() {
            !(q & 6) && zn()
        }), n = null;
        else {
            switch (pf(o)) {
                case 1:
                    n = mc;
                    break;
                case 4:
                    n = cf;
                    break;
                case 16:
                    n = is;
                    break;
                case 536870912:
                    n = df;
                    break;
                default:
                    n = is
            }
            n = _m(n, Pm.bind(null, e))
        }
        e.callbackPriority = t, e.callbackNode = n
    }
}

function Pm(e, t) {
    if (qa = -1, Za = 0, q & 6) throw Error(T(327));
    var n = e.callbackNode;
    if (zo() && e.callbackNode !== n) return null;
    var o = ls(e, e === we ? Se : 0);
    if (o === 0) return null;
    if (o & 30 || o & e.expiredLanes || t) t = ks(e, o);
    else {
        t = o;
        var r = q;
        q |= 2;
        var a = Tm();
        (we !== e || Se !== t) && ($t = null, rr = fe() + 500, ao(e, t));
        do try {
            $v();
            break
        } catch (i) {
            Am(e, i)
        }
        while (!0);
        bc(), Is.current = a, q = r, he !== null ? t = 0 : (we = null, Se = 0, t = ge)
    }
    if (t !== 0) {
        if (t === 2 && (r = ul(e), r !== 0 && (o = r, t = Fl(e, r))), t === 1) throw n = ta, ao(e, 0), hn(e, o), He(e, fe()), n;
        if (t === 6) hn(e, o);
        else {
            if (r = e.current.alternate, !(o & 30) && !Fv(r) && (t = ks(e, o), t === 2 && (a = ul(e), a !== 0 && (o = a, t = Fl(e, a))), t === 1)) throw n = ta, ao(e, 0), hn(e, o), He(e, fe()), n;
            switch (e.finishedWork = r, e.finishedLanes = o, t) {
                case 0:
                case 1:
                    throw Error(T(345));
                case 2:
                    Wn(e, ze, $t);
                    break;
                case 3:
                    if (hn(e, o), (o & 130023424) === o && (t = Uc + 500 - fe(), 10 < t)) {
                        if (ls(e, 0) !== 0) break;
                        if (r = e.suspendedLanes, (r & o) !== o) {
                            _e(), e.pingedLanes |= e.suspendedLanes & r;
                            break
                        }
                        e.timeoutHandle = yl(Wn.bind(null, e, ze, $t), t);
                        break
                    }
                    Wn(e, ze, $t);
                    break;
                case 4:
                    if (hn(e, o), (o & 4194240) === o) break;
                    for (t = e.eventTimes, r = -1; 0 < o;) {
                        var s = 31 - wt(o);
                        a = 1 << s, s = t[s], s > r && (r = s), o &= ~a
                    }
                    if (o = r, o = fe() - o, o = (120 > o ? 120 : 480 > o ? 480 : 1080 > o ? 1080 : 1920 > o ? 1920 : 3e3 > o ? 3e3 : 4320 > o ? 4320 : 1960 * Bv(o / 1960)) - o, 10 < o) {
                        e.timeoutHandle = yl(Wn.bind(null, e, ze, $t), o);
                        break
                    }
                    Wn(e, ze, $t);
                    break;
                case 5:
                    Wn(e, ze, $t);
                    break;
                default:
                    throw Error(T(329))
            }
        }
    }
    return He(e, fe()), e.callbackNode === n ? Pm.bind(null, e) : null
}

function Fl(e, t) {
    var n = Mr;
    return e.current.memoizedState.isDehydrated && (ao(e, t).flags |= 256), e = ks(e, t), e !== 2 && (t = ze, ze = n, t !== null && zl(t)), e
}

function zl(e) {
    ze === null ? ze = e : ze.push.apply(ze, e)
}

function Fv(e) {
    for (var t = e;;) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores, n !== null))
                for (var o = 0; o < n.length; o++) {
                    var r = n[o],
                        a = r.getSnapshot;
                    r = r.value;
                    try {
                        if (!St(a(), r)) return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
        else {
            if (t === e) break;
            for (; t.sibling === null;) {
                if (t.return === null || t.return === e) return !0;
                t = t.return
            }
            t.sibling.return = t.return, t = t.sibling
        }
    }
    return !0
}

function hn(e, t) {
    for (t &= ~$c, t &= ~Qs, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t;) {
        var n = 31 - wt(t),
            o = 1 << n;
        e[n] = -1, t &= ~o
    }
}

function bu(e) {
    if (q & 6) throw Error(T(327));
    zo();
    var t = ls(e, 0);
    if (!(t & 1)) return He(e, fe()), null;
    var n = ks(e, t);
    if (e.tag !== 0 && n === 2) {
        var o = ul(e);
        o !== 0 && (t = o, n = Fl(e, o))
    }
    if (n === 1) throw n = ta, ao(e, 0), hn(e, t), He(e, fe()), n;
    if (n === 6) throw Error(T(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Wn(e, ze, $t), He(e, fe()), null
}

function Vc(e, t) {
    var n = q;
    q |= 1;
    try {
        return e(t)
    } finally {
        q = n, q === 0 && (rr = fe() + 500, Us && zn())
    }
}

function po(e) {
    Sn !== null && Sn.tag === 0 && !(q & 6) && zo();
    var t = q;
    q |= 1;
    var n = st.transition,
        o = ee;
    try {
        if (st.transition = null, ee = 1, e) return e()
    } finally {
        ee = o, st.transition = n, q = t, !(q & 6) && zn()
    }
}

function Hc() {
    Ke = Oo.current, ae(Oo)
}

function ao(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, hv(n)), he !== null)
        for (n = he.return; n !== null;) {
            var o = n;
            switch (Ec(o), o.tag) {
                case 1:
                    o = o.type.childContextTypes, o != null && fs();
                    break;
                case 3:
                    nr(), ae(Ue), ae(Te), jc();
                    break;
                case 5:
                    Rc(o);
                    break;
                case 4:
                    nr();
                    break;
                case 13:
                    ae(le);
                    break;
                case 19:
                    ae(le);
                    break;
                case 10:
                    Pc(o.type._context);
                    break;
                case 22:
                case 23:
                    Hc()
            }
            n = n.return
        }
    if (we = e, he = e = Dn(e.current, null), Se = Ke = t, ge = 0, ta = null, $c = Qs = uo = 0, ze = Mr = null, qn !== null) {
        for (t = 0; t < qn.length; t++)
            if (n = qn[t], o = n.interleaved, o !== null) {
                n.interleaved = null;
                var r = o.next,
                    a = n.pending;
                if (a !== null) {
                    var s = a.next;
                    a.next = r, o.next = s
                }
                n.pending = o
            }
        qn = null
    }
    return e
}

function Am(e, t) {
    do {
        var n = he;
        try {
            if (bc(), Ya.current = Ss, Cs) {
                for (var o = ce.memoizedState; o !== null;) {
                    var r = o.queue;
                    r !== null && (r.pending = null), o = o.next
                }
                Cs = !1
            }
            if (co = 0, ye = xe = ce = null, Or = !1, Zr = 0, zc.current = null, n === null || n.return === null) {
                ge = 1, ta = t, he = null;
                break
            }
            e: {
                var a = e,
                    s = n.return,
                    i = n,
                    l = t;
                if (t = Se, i.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
                    var c = l,
                        d = i,
                        p = d.tag;
                    if (!(d.mode & 1) && (p === 0 || p === 11 || p === 15)) {
                        var m = d.alternate;
                        m ? (d.updateQueue = m.updateQueue, d.memoizedState = m.memoizedState, d.lanes = m.lanes) : (d.updateQueue = null, d.memoizedState = null)
                    }
                    var u = mu(s);
                    if (u !== null) {
                        u.flags &= -257, hu(u, s, i, a, t), u.mode & 1 && fu(a, c, t), t = u, l = c;
                        var C = t.updateQueue;
                        if (C === null) {
                            var v = new Set;
                            v.add(l), t.updateQueue = v
                        } else C.add(l);
                        break e
                    } else {
                        if (!(t & 1)) {
                            fu(a, c, t), Wc();
                            break e
                        }
                        l = Error(T(426))
                    }
                } else if (ie && i.mode & 1) {
                    var y = mu(s);
                    if (y !== null) {
                        !(y.flags & 65536) && (y.flags |= 256), hu(y, s, i, a, t), Nc(or(l, i));
                        break e
                    }
                }
                a = l = or(l, i),
                ge !== 4 && (ge = 2),
                Mr === null ? Mr = [a] : Mr.push(a),
                a = s;do {
                    switch (a.tag) {
                        case 3:
                            a.flags |= 65536, t &= -t, a.lanes |= t;
                            var h = pm(a, l, t);
                            iu(a, h);
                            break e;
                        case 1:
                            i = l;
                            var f = a.type,
                                x = a.stateNode;
                            if (!(a.flags & 128) && (typeof f.getDerivedStateFromError == "function" || x !== null && typeof x.componentDidCatch == "function" && (An === null || !An.has(x)))) {
                                a.flags |= 65536, t &= -t, a.lanes |= t;
                                var S = fm(a, i, t);
                                iu(a, S);
                                break e
                            }
                    }
                    a = a.return
                } while (a !== null)
            }
            Rm(n)
        } catch (I) {
            t = I, he === n && n !== null && (he = n = n.return);
            continue
        }
        break
    } while (!0)
}

function Tm() {
    var e = Is.current;
    return Is.current = Ss, e === null ? Ss : e
}

function Wc() {
    (ge === 0 || ge === 3 || ge === 2) && (ge = 4), we === null || !(uo & 268435455) && !(Qs & 268435455) || hn(we, Se)
}

function ks(e, t) {
    var n = q;
    q |= 2;
    var o = Tm();
    (we !== e || Se !== t) && ($t = null, ao(e, t));
    do try {
        zv();
        break
    } catch (r) {
        Am(e, r)
    }
    while (!0);
    if (bc(), q = n, Is.current = o, he !== null) throw Error(T(261));
    return we = null, Se = 0, ge
}

function zv() {
    for (; he !== null;) Dm(he)
}

function $v() {
    for (; he !== null && !px();) Dm(he)
}

function Dm(e) {
    var t = Om(e.alternate, e, Ke);
    e.memoizedProps = e.pendingProps, t === null ? Rm(e) : he = t, zc.current = null
}

function Rm(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return, t.flags & 32768) {
            if (n = Ov(n, t), n !== null) {
                n.flags &= 32767, he = n;
                return
            }
            if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
            else {
                ge = 6, he = null;
                return
            }
        } else if (n = jv(n, t, Ke), n !== null) {
            he = n;
            return
        }
        if (t = t.sibling, t !== null) {
            he = t;
            return
        }
        he = t = e
    } while (t !== null);
    ge === 0 && (ge = 5)
}

function Wn(e, t, n) {
    var o = ee,
        r = st.transition;
    try {
        st.transition = null, ee = 1, Uv(e, t, n, o)
    } finally {
        st.transition = r, ee = o
    }
    return null
}

function Uv(e, t, n, o) {
    do zo(); while (Sn !== null);
    if (q & 6) throw Error(T(327));
    n = e.finishedWork;
    var r = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(T(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var a = n.lanes | n.childLanes;
    if (Sx(e, a), e === we && (he = we = null, Se = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || _a || (_a = !0, _m(is, function() {
            return zo(), null
        })), a = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || a) {
        a = st.transition, st.transition = null;
        var s = ee;
        ee = 1;
        var i = q;
        q |= 4, zc.current = null, Mv(e, n), km(n, e), lv(vl), cs = !!xl, vl = xl = null, e.current = n, Lv(n), fx(), q = i, ee = s, st.transition = a
    } else e.current = n;
    if (_a && (_a = !1, Sn = e, Ns = r), a = e.pendingLanes, a === 0 && (An = null), xx(n.stateNode), He(e, fe()), t !== null)
        for (o = e.onRecoverableError, n = 0; n < t.length; n++) r = t[n], o(r.value, {
            componentStack: r.stack,
            digest: r.digest
        });
    if (Es) throw Es = !1, e = Ll, Ll = null, e;
    return Ns & 1 && e.tag !== 0 && zo(), a = e.pendingLanes, a & 1 ? e === Bl ? Lr++ : (Lr = 0, Bl = e) : Lr = 0, zn(), null
}

function zo() {
    if (Sn !== null) {
        var e = pf(Ns),
            t = st.transition,
            n = ee;
        try {
            if (st.transition = null, ee = 16 > e ? 16 : e, Sn === null) var o = !1;
            else {
                if (e = Sn, Sn = null, Ns = 0, q & 6) throw Error(T(331));
                var r = q;
                for (q |= 4, M = e.current; M !== null;) {
                    var a = M,
                        s = a.child;
                    if (M.flags & 16) {
                        var i = a.deletions;
                        if (i !== null) {
                            for (var l = 0; l < i.length; l++) {
                                var c = i[l];
                                for (M = c; M !== null;) {
                                    var d = M;
                                    switch (d.tag) {
                                        case 0:
                                        case 11:
                                        case 15:
                                            _r(8, d, a)
                                    }
                                    var p = d.child;
                                    if (p !== null) p.return = d, M = p;
                                    else
                                        for (; M !== null;) {
                                            d = M;
                                            var m = d.sibling,
                                                u = d.return;
                                            if (Im(d), d === c) {
                                                M = null;
                                                break
                                            }
                                            if (m !== null) {
                                                m.return = u, M = m;
                                                break
                                            }
                                            M = u
                                        }
                                }
                            }
                            var C = a.alternate;
                            if (C !== null) {
                                var v = C.child;
                                if (v !== null) {
                                    C.child = null;
                                    do {
                                        var y = v.sibling;
                                        v.sibling = null, v = y
                                    } while (v !== null)
                                }
                            }
                            M = a
                        }
                    }
                    if (a.subtreeFlags & 2064 && s !== null) s.return = a, M = s;
                    else e: for (; M !== null;) {
                        if (a = M, a.flags & 2048) switch (a.tag) {
                            case 0:
                            case 11:
                            case 15:
                                _r(9, a, a.return)
                        }
                        var h = a.sibling;
                        if (h !== null) {
                            h.return = a.return, M = h;
                            break e
                        }
                        M = a.return
                    }
                }
                var f = e.current;
                for (M = f; M !== null;) {
                    s = M;
                    var x = s.child;
                    if (s.subtreeFlags & 2064 && x !== null) x.return = s, M = x;
                    else e: for (s = f; M !== null;) {
                        if (i = M, i.flags & 2048) try {
                            switch (i.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    Ws(9, i)
                            }
                        } catch (I) {
                            pe(i, i.return, I)
                        }
                        if (i === s) {
                            M = null;
                            break e
                        }
                        var S = i.sibling;
                        if (S !== null) {
                            S.return = i.return, M = S;
                            break e
                        }
                        M = i.return
                    }
                }
                if (q = r, zn(), jt && typeof jt.onPostCommitFiberRoot == "function") try {
                    jt.onPostCommitFiberRoot(Ls, e)
                } catch {}
                o = !0
            }
            return o
        } finally {
            ee = n, st.transition = t
        }
    }
    return !1
}

function Pu(e, t, n) {
    t = or(n, t), t = pm(e, t, 1), e = Pn(e, t, 1), t = _e(), e !== null && (ca(e, 1, t), He(e, t))
}

function pe(e, t, n) {
    if (e.tag === 3) Pu(e, e, n);
    else
        for (; t !== null;) {
            if (t.tag === 3) {
                Pu(t, e, n);
                break
            } else if (t.tag === 1) {
                var o = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof o.componentDidCatch == "function" && (An === null || !An.has(o))) {
                    e = or(n, e), e = fm(t, e, 1), t = Pn(t, e, 1), e = _e(), t !== null && (ca(t, 1, e), He(t, e));
                    break
                }
            }
            t = t.return
        }
}

function Vv(e, t, n) {
    var o = e.pingCache;
    o !== null && o.delete(t), t = _e(), e.pingedLanes |= e.suspendedLanes & n, we === e && (Se & n) === n && (ge === 4 || ge === 3 && (Se & 130023424) === Se && 500 > fe() - Uc ? ao(e, 0) : $c |= n), He(e, t)
}

function jm(e, t) {
    t === 0 && (e.mode & 1 ? (t = Na, Na <<= 1, !(Na & 130023424) && (Na = 4194304)) : t = 1);
    var n = _e();
    e = Gt(e, t), e !== null && (ca(e, t, n), He(e, n))
}

function Hv(e) {
    var t = e.memoizedState,
        n = 0;
    t !== null && (n = t.retryLane), jm(e, n)
}

function Wv(e, t) {
    var n = 0;
    switch (e.tag) {
        case 13:
            var o = e.stateNode,
                r = e.memoizedState;
            r !== null && (n = r.retryLane);
            break;
        case 19:
            o = e.stateNode;
            break;
        default:
            throw Error(T(314))
    }
    o !== null && o.delete(t), jm(e, n)
}
var Om;
Om = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || Ue.current) $e = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128)) return $e = !1, Rv(e, t, n);
            $e = !!(e.flags & 131072)
        }
    else $e = !1, ie && t.flags & 1048576 && Bf(t, xs, t.index);
    switch (t.lanes = 0, t.tag) {
        case 2:
            var o = t.type;
            Xa(e, t), e = t.pendingProps;
            var r = Jo(t, Te.current);
            Fo(t, n), r = _c(null, t, o, e, r, n);
            var a = Mc();
            return t.flags |= 1, typeof r == "object" && r !== null && typeof r.render == "function" && r.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ve(o) ? (a = !0, ms(t)) : a = !1, t.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null, Tc(t), r.updater = Hs, t.stateNode = r, r._reactInternals = t, kl(t, o, e, n), t = Al(null, t, o, !0, a, n)) : (t.tag = 0, ie && a && Ic(t), je(null, t, r, n), t = t.child), t;
        case 16:
            o = t.elementType;
            e: {
                switch (Xa(e, t), e = t.pendingProps, r = o._init, o = r(o._payload), t.type = o, r = t.tag = Kv(o), e = mt(o, e), r) {
                    case 0:
                        t = Pl(null, t, o, e, n);
                        break e;
                    case 1:
                        t = gu(null, t, o, e, n);
                        break e;
                    case 11:
                        t = xu(null, t, o, e, n);
                        break e;
                    case 14:
                        t = vu(null, t, o, mt(o.type, e), n);
                        break e
                }
                throw Error(T(306, o, ""))
            }
            return t;
        case 0:
            return o = t.type, r = t.pendingProps, r = t.elementType === o ? r : mt(o, r), Pl(e, t, o, r, n);
        case 1:
            return o = t.type, r = t.pendingProps, r = t.elementType === o ? r : mt(o, r), gu(e, t, o, r, n);
        case 3:
            e: {
                if (vm(t), e === null) throw Error(T(387));o = t.pendingProps,
                a = t.memoizedState,
                r = a.element,
                Hf(e, t),
                ys(t, o, null, n);
                var s = t.memoizedState;
                if (o = s.element, a.isDehydrated)
                    if (a = {
                            element: o,
                            isDehydrated: !1,
                            cache: s.cache,
                            pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
                            transitions: s.transitions
                        }, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
                        r = or(Error(T(423)), t), t = yu(e, t, o, n, r);
                        break e
                    } else if (o !== r) {
                    r = or(Error(T(424)), t), t = yu(e, t, o, n, r);
                    break e
                } else
                    for (Ge = bn(t.stateNode.containerInfo.firstChild), Xe = t, ie = !0, yt = null, n = Uf(t, null, o, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
                else {
                    if (er(), o === r) {
                        t = Xt(e, t, n);
                        break e
                    }
                    je(e, t, o, n)
                }
                t = t.child
            }
            return t;
        case 5:
            return Wf(t), e === null && Il(t), o = t.type, r = t.pendingProps, a = e !== null ? e.memoizedProps : null, s = r.children, gl(o, r) ? s = null : a !== null && gl(o, a) && (t.flags |= 32), xm(e, t), je(e, t, s, n), t.child;
        case 6:
            return e === null && Il(t), null;
        case 13:
            return gm(e, t, n);
        case 4:
            return Dc(t, t.stateNode.containerInfo), o = t.pendingProps, e === null ? t.child = tr(t, null, o, n) : je(e, t, o, n), t.child;
        case 11:
            return o = t.type, r = t.pendingProps, r = t.elementType === o ? r : mt(o, r), xu(e, t, o, r, n);
        case 7:
            return je(e, t, t.pendingProps, n), t.child;
        case 8:
            return je(e, t, t.pendingProps.children, n), t.child;
        case 12:
            return je(e, t, t.pendingProps.children, n), t.child;
        case 10:
            e: {
                if (o = t.type._context, r = t.pendingProps, a = t.memoizedProps, s = r.value, ne(vs, o._currentValue), o._currentValue = s, a !== null)
                    if (St(a.value, s)) {
                        if (a.children === r.children && !Ue.current) {
                            t = Xt(e, t, n);
                            break e
                        }
                    } else
                        for (a = t.child, a !== null && (a.return = t); a !== null;) {
                            var i = a.dependencies;
                            if (i !== null) {
                                s = a.child;
                                for (var l = i.firstContext; l !== null;) {
                                    if (l.context === o) {
                                        if (a.tag === 1) {
                                            l = Qt(-1, n & -n), l.tag = 2;
                                            var c = a.updateQueue;
                                            if (c !== null) {
                                                c = c.shared;
                                                var d = c.pending;
                                                d === null ? l.next = l : (l.next = d.next, d.next = l), c.pending = l
                                            }
                                        }
                                        a.lanes |= n, l = a.alternate, l !== null && (l.lanes |= n), El(a.return, n, t), i.lanes |= n;
                                        break
                                    }
                                    l = l.next
                                }
                            } else if (a.tag === 10) s = a.type === t.type ? null : a.child;
                            else if (a.tag === 18) {
                                if (s = a.return, s === null) throw Error(T(341));
                                s.lanes |= n, i = s.alternate, i !== null && (i.lanes |= n), El(s, n, t), s = a.sibling
                            } else s = a.child;
                            if (s !== null) s.return = a;
                            else
                                for (s = a; s !== null;) {
                                    if (s === t) {
                                        s = null;
                                        break
                                    }
                                    if (a = s.sibling, a !== null) {
                                        a.return = s.return, s = a;
                                        break
                                    }
                                    s = s.return
                                }
                            a = s
                        }
                je(e, t, r.children, n),
                t = t.child
            }
            return t;
        case 9:
            return r = t.type, o = t.pendingProps.children, Fo(t, n), r = it(r), o = o(r), t.flags |= 1, je(e, t, o, n), t.child;
        case 14:
            return o = t.type, r = mt(o, t.pendingProps), r = mt(o.type, r), vu(e, t, o, r, n);
        case 15:
            return mm(e, t, t.type, t.pendingProps, n);
        case 17:
            return o = t.type, r = t.pendingProps, r = t.elementType === o ? r : mt(o, r), Xa(e, t), t.tag = 1, Ve(o) ? (e = !0, ms(t)) : e = !1, Fo(t, n), um(t, o, r), kl(t, o, r, n), Al(null, t, o, !0, e, n);
        case 19:
            return ym(e, t, n);
        case 22:
            return hm(e, t, n)
    }
    throw Error(T(156, t.tag))
};

function _m(e, t) {
    return lf(e, t)
}

function Qv(e, t, n, o) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = o, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
}

function at(e, t, n, o) {
    return new Qv(e, t, n, o)
}

function Qc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent)
}

function Kv(e) {
    if (typeof e == "function") return Qc(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof, e === uc) return 11;
        if (e === pc) return 14
    }
    return 2
}

function Dn(e, t) {
    var n = e.alternate;
    return n === null ? (n = at(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n
}

function Ja(e, t, n, o, r, a) {
    var s = 2;
    if (o = e, typeof e == "function") Qc(e) && (s = 1);
    else if (typeof e == "string") s = 5;
    else e: switch (e) {
        case Eo:
            return so(n.children, r, a, t);
        case dc:
            s = 8, r |= 8;
            break;
        case Xi:
            return e = at(12, n, t, r | 2), e.elementType = Xi, e.lanes = a, e;
        case qi:
            return e = at(13, n, t, r), e.elementType = qi, e.lanes = a, e;
        case Zi:
            return e = at(19, n, t, r), e.elementType = Zi, e.lanes = a, e;
        case Hp:
            return Ks(n, r, a, t);
        default:
            if (typeof e == "object" && e !== null) switch (e.$$typeof) {
                case Up:
                    s = 10;
                    break e;
                case Vp:
                    s = 9;
                    break e;
                case uc:
                    s = 11;
                    break e;
                case pc:
                    s = 14;
                    break e;
                case pn:
                    s = 16, o = null;
                    break e
            }
            throw Error(T(130, e == null ? e : typeof e, ""))
    }
    return t = at(s, n, t, r), t.elementType = e, t.type = o, t.lanes = a, t
}

function so(e, t, n, o) {
    return e = at(7, e, o, t), e.lanes = n, e
}

function Ks(e, t, n, o) {
    return e = at(22, e, o, t), e.elementType = Hp, e.lanes = n, e.stateNode = {
        isHidden: !1
    }, e
}

function zi(e, t, n) {
    return e = at(6, e, null, t), e.lanes = n, e
}

function $i(e, t, n) {
    return t = at(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    }, t
}

function Yv(e, t, n, o, r) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ci(0), this.expirationTimes = Ci(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ci(0), this.identifierPrefix = o, this.onRecoverableError = r, this.mutableSourceEagerHydrationData = null
}

function Kc(e, t, n, o, r, a, s, i, l) {
    return e = new Yv(e, t, n, i, l), t === 1 ? (t = 1, a === !0 && (t |= 8)) : t = 0, a = at(3, null, null, t), e.current = a, a.stateNode = e, a.memoizedState = {
        element: o,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    }, Tc(a), e
}

function Gv(e, t, n) {
    var o = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: Io,
        key: o == null ? null : "" + o,
        children: e,
        containerInfo: t,
        implementation: n
    }
}

function Mm(e) {
    if (!e) return jn;
    e = e._reactInternals;
    e: {
        if (ho(e) !== e || e.tag !== 1) throw Error(T(170));
        var t = e;do {
            switch (t.tag) {
                case 3:
                    t = t.stateNode.context;
                    break e;
                case 1:
                    if (Ve(t.type)) {
                        t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                        break e
                    }
            }
            t = t.return
        } while (t !== null);
        throw Error(T(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (Ve(n)) return Mf(e, n, t)
    }
    return t
}

function Lm(e, t, n, o, r, a, s, i, l) {
    return e = Kc(n, o, !0, e, r, a, s, i, l), e.context = Mm(null), n = e.current, o = _e(), r = Tn(n), a = Qt(o, r), a.callback = t ? ? null, Pn(n, a, r), e.current.lanes = r, ca(e, r, o), He(e, o), e
}

function Ys(e, t, n, o) {
    var r = t.current,
        a = _e(),
        s = Tn(r);
    return n = Mm(n), t.context === null ? t.context = n : t.pendingContext = n, t = Qt(a, s), t.payload = {
        element: e
    }, o = o === void 0 ? null : o, o !== null && (t.callback = o), e = Pn(r, t, s), e !== null && (Ct(e, r, s, a), Ka(e, r, s)), s
}

function bs(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
        case 5:
            return e.child.stateNode;
        default:
            return e.child.stateNode
    }
}

function Au(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}

function Yc(e, t) {
    Au(e, t), (e = e.alternate) && Au(e, t)
}

function Xv() {
    return null
}
var Bm = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
};

function Gc(e) {
    this._internalRoot = e
}
Gs.prototype.render = Gc.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(T(409));
    Ys(e, t, null, null)
};
Gs.prototype.unmount = Gc.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        po(function() {
            Ys(null, e, null, null)
        }), t[Yt] = null
    }
};

function Gs(e) {
    this._internalRoot = e
}
Gs.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = hf();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < mn.length && t !== 0 && t < mn[n].priority; n++);
        mn.splice(n, 0, e), n === 0 && vf(e)
    }
};

function Xc(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}

function Xs(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}

function Tu() {}

function qv(e, t, n, o, r) {
    if (r) {
        if (typeof o == "function") {
            var a = o;
            o = function() {
                var c = bs(s);
                a.call(c)
            }
        }
        var s = Lm(t, o, e, 0, null, !1, !1, "", Tu);
        return e._reactRootContainer = s, e[Yt] = s.current, Kr(e.nodeType === 8 ? e.parentNode : e), po(), s
    }
    for (; r = e.lastChild;) e.removeChild(r);
    if (typeof o == "function") {
        var i = o;
        o = function() {
            var c = bs(l);
            i.call(c)
        }
    }
    var l = Kc(e, 0, !1, null, null, !1, !1, "", Tu);
    return e._reactRootContainer = l, e[Yt] = l.current, Kr(e.nodeType === 8 ? e.parentNode : e), po(function() {
        Ys(t, l, n, o)
    }), l
}

function qs(e, t, n, o, r) {
    var a = n._reactRootContainer;
    if (a) {
        var s = a;
        if (typeof r == "function") {
            var i = r;
            r = function() {
                var l = bs(s);
                i.call(l)
            }
        }
        Ys(t, s, e, r)
    } else s = qv(n, t, e, r, o);
    return bs(s)
}
ff = function(e) {
    switch (e.tag) {
        case 3:
            var t = e.stateNode;
            if (t.current.memoizedState.isDehydrated) {
                var n = br(t.pendingLanes);
                n !== 0 && (hc(t, n | 1), He(t, fe()), !(q & 6) && (rr = fe() + 500, zn()))
            }
            break;
        case 13:
            po(function() {
                var o = Gt(e, 1);
                if (o !== null) {
                    var r = _e();
                    Ct(o, e, 1, r)
                }
            }), Yc(e, 1)
    }
};
xc = function(e) {
    if (e.tag === 13) {
        var t = Gt(e, 134217728);
        if (t !== null) {
            var n = _e();
            Ct(t, e, 134217728, n)
        }
        Yc(e, 134217728)
    }
};
mf = function(e) {
    if (e.tag === 13) {
        var t = Tn(e),
            n = Gt(e, t);
        if (n !== null) {
            var o = _e();
            Ct(n, e, t, o)
        }
        Yc(e, t)
    }
};
hf = function() {
    return ee
};
xf = function(e, t) {
    var n = ee;
    try {
        return ee = e, t()
    } finally {
        ee = n
    }
};
ll = function(e, t, n) {
    switch (t) {
        case "input":
            if (tl(e, n), t = n.name, n.type === "radio" && t != null) {
                for (n = e; n.parentNode;) n = n.parentNode;
                for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
                    var o = n[t];
                    if (o !== e && o.form === e.form) {
                        var r = $s(o);
                        if (!r) throw Error(T(90));
                        Qp(o), tl(o, r)
                    }
                }
            }
            break;
        case "textarea":
            Yp(e, n);
            break;
        case "select":
            t = n.value, t != null && _o(e, !!n.multiple, t, !1)
    }
};
tf = Vc;
nf = po;
var Zv = {
        usingClientEntryPoint: !1,
        Events: [ua, Po, $s, Jp, ef, Vc]
    },
    Sr = {
        findFiberByHostInstance: Xn,
        bundleType: 0,
        version: "18.3.1",
        rendererPackageName: "react-dom"
    },
    Jv = {
        bundleType: Sr.bundleType,
        version: Sr.version,
        rendererPackageName: Sr.rendererPackageName,
        rendererConfig: Sr.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: Jt.ReactCurrentDispatcher,
        findHostInstanceByFiber: function(e) {
            return e = af(e), e === null ? null : e.stateNode
        },
        findFiberByHostInstance: Sr.findFiberByHostInstance || Xv,
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
    };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ma = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ma.isDisabled && Ma.supportsFiber) try {
        Ls = Ma.inject(Jv), jt = Ma
    } catch {}
}
Je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Zv;
Je.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Xc(t)) throw Error(T(200));
    return Gv(e, t, null, n)
};
Je.createRoot = function(e, t) {
    if (!Xc(e)) throw Error(T(299));
    var n = !1,
        o = "",
        r = Bm;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onRecoverableError !== void 0 && (r = t.onRecoverableError)), t = Kc(e, 1, !1, null, null, n, !1, o, r), e[Yt] = t.current, Kr(e.nodeType === 8 ? e.parentNode : e), new Gc(t)
};
Je.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0) throw typeof e.render == "function" ? Error(T(188)) : (e = Object.keys(e).join(","), Error(T(268, e)));
    return e = af(t), e = e === null ? null : e.stateNode, e
};
Je.flushSync = function(e) {
    return po(e)
};
Je.hydrate = function(e, t, n) {
    if (!Xs(t)) throw Error(T(200));
    return qs(null, e, t, !0, n)
};
Je.hydrateRoot = function(e, t, n) {
    if (!Xc(e)) throw Error(T(405));
    var o = n != null && n.hydratedSources || null,
        r = !1,
        a = "",
        s = Bm;
    if (n != null && (n.unstable_strictMode === !0 && (r = !0), n.identifierPrefix !== void 0 && (a = n.identifierPrefix), n.onRecoverableError !== void 0 && (s = n.onRecoverableError)), t = Lm(t, null, e, 1, n ? ? null, r, !1, a, s), e[Yt] = t.current, Kr(e), o)
        for (e = 0; e < o.length; e++) n = o[e], r = n._getVersion, r = r(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, r] : t.mutableSourceEagerHydrationData.push(n, r);
    return new Gs(t)
};
Je.render = function(e, t, n) {
    if (!Xs(t)) throw Error(T(200));
    return qs(null, e, t, !1, n)
};
Je.unmountComponentAtNode = function(e) {
    if (!Xs(e)) throw Error(T(40));
    return e._reactRootContainer ? (po(function() {
        qs(null, null, e, !1, function() {
            e._reactRootContainer = null, e[Yt] = null
        })
    }), !0) : !1
};
Je.unstable_batchedUpdates = Vc;
Je.unstable_renderSubtreeIntoContainer = function(e, t, n, o) {
    if (!Xs(n)) throw Error(T(200));
    if (e == null || e._reactInternals === void 0) throw Error(T(38));
    return qs(e, t, n, !1, o)
};
Je.version = "18.3.1-next-f1338f8080-20240426";

function Fm() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Fm)
    } catch (e) {
        console.error(e)
    }
}
Fm(), Bp.exports = Je;
var fa = Bp.exports;
const zm = Np(fa);
var $m, Du = fa;
$m = Du.createRoot, Du.hydrateRoot;
const eg = 1,
    tg = 1e6;
let Ui = 0;

function ng() {
    return Ui = (Ui + 1) % Number.MAX_SAFE_INTEGER, Ui.toString()
}
const Vi = new Map,
    Ru = e => {
        if (Vi.has(e)) return;
        const t = setTimeout(() => {
            Vi.delete(e), Br({
                type: "REMOVE_TOAST",
                toastId: e
            })
        }, tg);
        Vi.set(e, t)
    },
    og = (e, t) => {
        switch (t.type) {
            case "ADD_TOAST":
                return { ...e,
                    toasts: [t.toast, ...e.toasts].slice(0, eg)
                };
            case "UPDATE_TOAST":
                return { ...e,
                    toasts: e.toasts.map(n => n.id === t.toast.id ? { ...n,
                        ...t.toast
                    } : n)
                };
            case "DISMISS_TOAST":
                {
                    const {
                        toastId: n
                    } = t;
                    return n ? Ru(n) : e.toasts.forEach(o => {
                        Ru(o.id)
                    }),
                    { ...e,
                        toasts: e.toasts.map(o => o.id === n || n === void 0 ? { ...o,
                            open: !1
                        } : o)
                    }
                }
            case "REMOVE_TOAST":
                return t.toastId === void 0 ? { ...e,
                    toasts: []
                } : { ...e,
                    toasts: e.toasts.filter(n => n.id !== t.toastId)
                }
        }
    },
    es = [];
let ts = {
    toasts: []
};

function Br(e) {
    ts = og(ts, e), es.forEach(t => {
        t(ts)
    })
}

function rg({ ...e
}) {
    const t = ng(),
        n = r => Br({
            type: "UPDATE_TOAST",
            toast: { ...r,
                id: t
            }
        }),
        o = () => Br({
            type: "DISMISS_TOAST",
            toastId: t
        });
    return Br({
        type: "ADD_TOAST",
        toast: { ...e,
            id: t,
            open: !0,
            onOpenChange: r => {
                r || o()
            }
        }
    }), {
        id: t,
        dismiss: o,
        update: n
    }
}

function ag() {
    const [e, t] = w.useState(ts);
    return w.useEffect(() => (es.push(t), () => {
        const n = es.indexOf(t);
        n > -1 && es.splice(n, 1)
    }), [e]), { ...e,
        toast: rg,
        dismiss: n => Br({
            type: "DISMISS_TOAST",
            toastId: n
        })
    }
}

function ve(e, t, {
    checkForDefaultPrevented: n = !0
} = {}) {
    return function(r) {
        if (e == null || e(r), n === !1 || !r.defaultPrevented) return t == null ? void 0 : t(r)
    }
}

function ju(e, t) {
    if (typeof e == "function") return e(t);
    e != null && (e.current = t)
}

function Um(...e) {
    return t => {
        let n = !1;
        const o = e.map(r => {
            const a = ju(r, t);
            return !n && typeof a == "function" && (n = !0), a
        });
        if (n) return () => {
            for (let r = 0; r < o.length; r++) {
                const a = o[r];
                typeof a == "function" ? a() : ju(e[r], null)
            }
        }
    }
}

function It(...e) {
    return w.useCallback(Um(...e), e)
}

function Zs(e, t = []) {
    let n = [];

    function o(a, s) {
        const i = w.createContext(s),
            l = n.length;
        n = [...n, s];
        const c = p => {
            var h;
            const {
                scope: m,
                children: u,
                ...C
            } = p, v = ((h = m == null ? void 0 : m[e]) == null ? void 0 : h[l]) || i, y = w.useMemo(() => C, Object.values(C));
            return g.jsx(v.Provider, {
                value: y,
                children: u
            })
        };
        c.displayName = a + "Provider";

        function d(p, m) {
            var v;
            const u = ((v = m == null ? void 0 : m[e]) == null ? void 0 : v[l]) || i,
                C = w.useContext(u);
            if (C) return C;
            if (s !== void 0) return s;
            throw new Error(`\`${p}\` must be used within \`${a}\``)
        }
        return [c, d]
    }
    const r = () => {
        const a = n.map(s => w.createContext(s));
        return function(i) {
            const l = (i == null ? void 0 : i[e]) || a;
            return w.useMemo(() => ({
                [`__scope${e}`]: { ...i,
                    [e]: l
                }
            }), [i, l])
        }
    };
    return r.scopeName = e, [o, sg(r, ...t)]
}

function sg(...e) {
    const t = e[0];
    if (e.length === 1) return t;
    const n = () => {
        const o = e.map(r => ({
            useScope: r(),
            scopeName: r.scopeName
        }));
        return function(a) {
            const s = o.reduce((i, {
                useScope: l,
                scopeName: c
            }) => {
                const p = l(a)[`__scope${c}`];
                return { ...i,
                    ...p
                }
            }, {});
            return w.useMemo(() => ({
                [`__scope${t.scopeName}`]: s
            }), [s])
        }
    };
    return n.scopeName = t.scopeName, n
}

function Ps(e) {
    const t = lg(e),
        n = w.forwardRef((o, r) => {
            const {
                children: a,
                ...s
            } = o, i = w.Children.toArray(a), l = i.find(dg);
            if (l) {
                const c = l.props.children,
                    d = i.map(p => p === l ? w.Children.count(c) > 1 ? w.Children.only(null) : w.isValidElement(c) ? c.props.children : null : p);
                return g.jsx(t, { ...s,
                    ref: r,
                    children: w.isValidElement(c) ? w.cloneElement(c, void 0, d) : null
                })
            }
            return g.jsx(t, { ...s,
                ref: r,
                children: a
            })
        });
    return n.displayName = `${e}.Slot`, n
}
var ig = Ps("Slot");

function lg(e) {
    const t = w.forwardRef((n, o) => {
        const {
            children: r,
            ...a
        } = n;
        if (w.isValidElement(r)) {
            const s = pg(r),
                i = ug(a, r.props);
            return r.type !== w.Fragment && (i.ref = o ? Um(o, s) : s), w.cloneElement(r, i)
        }
        return w.Children.count(r) > 1 ? w.Children.only(null) : null
    });
    return t.displayName = `${e}.SlotClone`, t
}
var Vm = Symbol("radix.slottable");

function cg(e) {
    const t = ({
        children: n
    }) => g.jsx(g.Fragment, {
        children: n
    });
    return t.displayName = `${e}.Slottable`, t.__radixId = Vm, t
}

function dg(e) {
    return w.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Vm
}

function ug(e, t) {
    const n = { ...t
    };
    for (const o in t) {
        const r = e[o],
            a = t[o];
        /^on[A-Z]/.test(o) ? r && a ? n[o] = (...i) => {
            const l = a(...i);
            return r(...i), l
        } : r && (n[o] = r) : o === "style" ? n[o] = { ...r,
            ...a
        } : o === "className" && (n[o] = [r, a].filter(Boolean).join(" "))
    }
    return { ...e,
        ...n
    }
}

function pg(e) {
    var o, r;
    let t = (o = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : o.get,
        n = t && "isReactWarning" in t && t.isReactWarning;
    return n ? e.ref : (t = (r = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : r.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}

function fg(e) {
    const t = e + "CollectionProvider",
        [n, o] = Zs(t),
        [r, a] = n(t, {
            collectionRef: {
                current: null
            },
            itemMap: new Map
        }),
        s = v => {
            const {
                scope: y,
                children: h
            } = v, f = D.useRef(null), x = D.useRef(new Map).current;
            return g.jsx(r, {
                scope: y,
                itemMap: x,
                collectionRef: f,
                children: h
            })
        };
    s.displayName = t;
    const i = e + "CollectionSlot",
        l = Ps(i),
        c = D.forwardRef((v, y) => {
            const {
                scope: h,
                children: f
            } = v, x = a(i, h), S = It(y, x.collectionRef);
            return g.jsx(l, {
                ref: S,
                children: f
            })
        });
    c.displayName = i;
    const d = e + "CollectionItemSlot",
        p = "data-radix-collection-item",
        m = Ps(d),
        u = D.forwardRef((v, y) => {
            const {
                scope: h,
                children: f,
                ...x
            } = v, S = D.useRef(null), I = It(y, S), E = a(d, h);
            return D.useEffect(() => (E.itemMap.set(S, {
                ref: S,
                ...x
            }), () => void E.itemMap.delete(S))), g.jsx(m, {
                [p]: "",
                ref: I,
                children: f
            })
        });
    u.displayName = d;

    function C(v) {
        const y = a(e + "CollectionConsumer", v);
        return D.useCallback(() => {
            const f = y.collectionRef.current;
            if (!f) return [];
            const x = Array.from(f.querySelectorAll(`[${p}]`));
            return Array.from(y.itemMap.values()).sort((E, N) => x.indexOf(E.ref.current) - x.indexOf(N.ref.current))
        }, [y.collectionRef, y.itemMap])
    }
    return [{
        Provider: s,
        Slot: c,
        ItemSlot: u
    }, C, o]
}
var mg = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"],
    Qe = mg.reduce((e, t) => {
        const n = Ps(`Primitive.${t}`),
            o = w.forwardRef((r, a) => {
                const {
                    asChild: s,
                    ...i
                } = r, l = s ? n : t;
                return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), g.jsx(l, { ...i,
                    ref: a
                })
            });
        return o.displayName = `Primitive.${t}`, { ...e,
            [t]: o
        }
    }, {});

function Hm(e, t) {
    e && fa.flushSync(() => e.dispatchEvent(t))
}

function On(e) {
    const t = w.useRef(e);
    return w.useEffect(() => {
        t.current = e
    }), w.useMemo(() => (...n) => {
        var o;
        return (o = t.current) == null ? void 0 : o.call(t, ...n)
    }, [])
}

function hg(e, t = globalThis == null ? void 0 : globalThis.document) {
    const n = On(e);
    w.useEffect(() => {
        const o = r => {
            r.key === "Escape" && n(r)
        };
        return t.addEventListener("keydown", o, {
            capture: !0
        }), () => t.removeEventListener("keydown", o, {
            capture: !0
        })
    }, [n, t])
}
var xg = "DismissableLayer",
    $l = "dismissableLayer.update",
    vg = "dismissableLayer.pointerDownOutside",
    gg = "dismissableLayer.focusOutside",
    Ou, Wm = w.createContext({
        layers: new Set,
        layersWithOutsidePointerEventsDisabled: new Set,
        branches: new Set
    }),
    qc = w.forwardRef((e, t) => {
        const {
            disableOutsidePointerEvents: n = !1,
            onEscapeKeyDown: o,
            onPointerDownOutside: r,
            onFocusOutside: a,
            onInteractOutside: s,
            onDismiss: i,
            ...l
        } = e, c = w.useContext(Wm), [d, p] = w.useState(null), m = (d == null ? void 0 : d.ownerDocument) ? ? (globalThis == null ? void 0 : globalThis.document), [, u] = w.useState({}), C = It(t, N => p(N)), v = Array.from(c.layers), [y] = [...c.layersWithOutsidePointerEventsDisabled].slice(-1), h = v.indexOf(y), f = d ? v.indexOf(d) : -1, x = c.layersWithOutsidePointerEventsDisabled.size > 0, S = f >= h, I = wg(N => {
            const A = N.target,
                j = [...c.branches].some(R => R.contains(A));
            !S || j || (r == null || r(N), s == null || s(N), N.defaultPrevented || i == null || i())
        }, m), E = Cg(N => {
            const A = N.target;
            [...c.branches].some(R => R.contains(A)) || (a == null || a(N), s == null || s(N), N.defaultPrevented || i == null || i())
        }, m);
        return hg(N => {
            f === c.layers.size - 1 && (o == null || o(N), !N.defaultPrevented && i && (N.preventDefault(), i()))
        }, m), w.useEffect(() => {
            if (d) return n && (c.layersWithOutsidePointerEventsDisabled.size === 0 && (Ou = m.body.style.pointerEvents, m.body.style.pointerEvents = "none"), c.layersWithOutsidePointerEventsDisabled.add(d)), c.layers.add(d), _u(), () => {
                n && c.layersWithOutsidePointerEventsDisabled.size === 1 && (m.body.style.pointerEvents = Ou)
            }
        }, [d, m, n, c]), w.useEffect(() => () => {
            d && (c.layers.delete(d), c.layersWithOutsidePointerEventsDisabled.delete(d), _u())
        }, [d, c]), w.useEffect(() => {
            const N = () => u({});
            return document.addEventListener($l, N), () => document.removeEventListener($l, N)
        }, []), g.jsx(Qe.div, { ...l,
            ref: C,
            style: {
                pointerEvents: x ? S ? "auto" : "none" : void 0,
                ...e.style
            },
            onFocusCapture: ve(e.onFocusCapture, E.onFocusCapture),
            onBlurCapture: ve(e.onBlurCapture, E.onBlurCapture),
            onPointerDownCapture: ve(e.onPointerDownCapture, I.onPointerDownCapture)
        })
    });
qc.displayName = xg;
var yg = "DismissableLayerBranch",
    Qm = w.forwardRef((e, t) => {
        const n = w.useContext(Wm),
            o = w.useRef(null),
            r = It(t, o);
        return w.useEffect(() => {
            const a = o.current;
            if (a) return n.branches.add(a), () => {
                n.branches.delete(a)
            }
        }, [n.branches]), g.jsx(Qe.div, { ...e,
            ref: r
        })
    });
Qm.displayName = yg;

function wg(e, t = globalThis == null ? void 0 : globalThis.document) {
    const n = On(e),
        o = w.useRef(!1),
        r = w.useRef(() => {});
    return w.useEffect(() => {
        const a = i => {
                if (i.target && !o.current) {
                    let l = function() {
                        Km(vg, n, c, {
                            discrete: !0
                        })
                    };
                    const c = {
                        originalEvent: i
                    };
                    i.pointerType === "touch" ? (t.removeEventListener("click", r.current), r.current = l, t.addEventListener("click", r.current, {
                        once: !0
                    })) : l()
                } else t.removeEventListener("click", r.current);
                o.current = !1
            },
            s = window.setTimeout(() => {
                t.addEventListener("pointerdown", a)
            }, 0);
        return () => {
            window.clearTimeout(s), t.removeEventListener("pointerdown", a), t.removeEventListener("click", r.current)
        }
    }, [t, n]), {
        onPointerDownCapture: () => o.current = !0
    }
}

function Cg(e, t = globalThis == null ? void 0 : globalThis.document) {
    const n = On(e),
        o = w.useRef(!1);
    return w.useEffect(() => {
        const r = a => {
            a.target && !o.current && Km(gg, n, {
                originalEvent: a
            }, {
                discrete: !1
            })
        };
        return t.addEventListener("focusin", r), () => t.removeEventListener("focusin", r)
    }, [t, n]), {
        onFocusCapture: () => o.current = !0,
        onBlurCapture: () => o.current = !1
    }
}

function _u() {
    const e = new CustomEvent($l);
    document.dispatchEvent(e)
}

function Km(e, t, n, {
    discrete: o
}) {
    const r = n.originalEvent.target,
        a = new CustomEvent(e, {
            bubbles: !1,
            cancelable: !0,
            detail: n
        });
    t && r.addEventListener(e, t, {
        once: !0
    }), o ? Hm(r, a) : r.dispatchEvent(a)
}
var Sg = qc,
    Ig = Qm,
    _n = globalThis != null && globalThis.document ? w.useLayoutEffect : () => {},
    Eg = "Portal",
    Ym = w.forwardRef((e, t) => {
        var i;
        const {
            container: n,
            ...o
        } = e, [r, a] = w.useState(!1);
        _n(() => a(!0), []);
        const s = n || r && ((i = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : i.body);
        return s ? zm.createPortal(g.jsx(Qe.div, { ...o,
            ref: t
        }), s) : null
    });
Ym.displayName = Eg;

function Ng(e, t) {
    return w.useReducer((n, o) => t[n][o] ? ? n, e)
}
var Zc = e => {
    const {
        present: t,
        children: n
    } = e, o = kg(t), r = typeof n == "function" ? n({
        present: o.isPresent
    }) : w.Children.only(n), a = It(o.ref, bg(r));
    return typeof n == "function" || o.isPresent ? w.cloneElement(r, {
        ref: a
    }) : null
};
Zc.displayName = "Presence";

function kg(e) {
    const [t, n] = w.useState(), o = w.useRef(null), r = w.useRef(e), a = w.useRef("none"), s = e ? "mounted" : "unmounted", [i, l] = Ng(s, {
        mounted: {
            UNMOUNT: "unmounted",
            ANIMATION_OUT: "unmountSuspended"
        },
        unmountSuspended: {
            MOUNT: "mounted",
            ANIMATION_END: "unmounted"
        },
        unmounted: {
            MOUNT: "mounted"
        }
    });
    return w.useEffect(() => {
        const c = La(o.current);
        a.current = i === "mounted" ? c : "none"
    }, [i]), _n(() => {
        const c = o.current,
            d = r.current;
        if (d !== e) {
            const m = a.current,
                u = La(c);
            e ? l("MOUNT") : u === "none" || (c == null ? void 0 : c.display) === "none" ? l("UNMOUNT") : l(d && m !== u ? "ANIMATION_OUT" : "UNMOUNT"), r.current = e
        }
    }, [e, l]), _n(() => {
        if (t) {
            let c;
            const d = t.ownerDocument.defaultView ? ? window,
                p = u => {
                    const v = La(o.current).includes(u.animationName);
                    if (u.target === t && v && (l("ANIMATION_END"), !r.current)) {
                        const y = t.style.animationFillMode;
                        t.style.animationFillMode = "forwards", c = d.setTimeout(() => {
                            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = y)
                        })
                    }
                },
                m = u => {
                    u.target === t && (a.current = La(o.current))
                };
            return t.addEventListener("animationstart", m), t.addEventListener("animationcancel", p), t.addEventListener("animationend", p), () => {
                d.clearTimeout(c), t.removeEventListener("animationstart", m), t.removeEventListener("animationcancel", p), t.removeEventListener("animationend", p)
            }
        } else l("ANIMATION_END")
    }, [t, l]), {
        isPresent: ["mounted", "unmountSuspended"].includes(i),
        ref: w.useCallback(c => {
            o.current = c ? getComputedStyle(c) : null, n(c)
        }, [])
    }
}

function La(e) {
    return (e == null ? void 0 : e.animationName) || "none"
}

function bg(e) {
    var o, r;
    let t = (o = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : o.get,
        n = t && "isReactWarning" in t && t.isReactWarning;
    return n ? e.ref : (t = (r = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : r.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}
var Pg = Mp[" useInsertionEffect ".trim().toString()] || _n;

function Ag({
    prop: e,
    defaultProp: t,
    onChange: n = () => {},
    caller: o
}) {
    const [r, a, s] = Tg({
        defaultProp: t,
        onChange: n
    }), i = e !== void 0, l = i ? e : r; {
        const d = w.useRef(e !== void 0);
        w.useEffect(() => {
            const p = d.current;
            p !== i && console.warn(`${o} is changing from ${p?"controlled":"uncontrolled"} to ${i?"controlled":"uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`), d.current = i
        }, [i, o])
    }
    const c = w.useCallback(d => {
        var p;
        if (i) {
            const m = Dg(d) ? d(e) : d;
            m !== e && ((p = s.current) == null || p.call(s, m))
        } else a(d)
    }, [i, e, a, s]);
    return [l, c]
}

function Tg({
    defaultProp: e,
    onChange: t
}) {
    const [n, o] = w.useState(e), r = w.useRef(n), a = w.useRef(t);
    return Pg(() => {
        a.current = t
    }, [t]), w.useEffect(() => {
        var s;
        r.current !== n && ((s = a.current) == null || s.call(a, n), r.current = n)
    }, [n, r]), [n, o, a]
}

function Dg(e) {
    return typeof e == "function"
}
var Rg = Object.freeze({
        position: "absolute",
        border: 0,
        width: 1,
        height: 1,
        padding: 0,
        margin: -1,
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        wordWrap: "normal"
    }),
    jg = "VisuallyHidden",
    Js = w.forwardRef((e, t) => g.jsx(Qe.span, { ...e,
        ref: t,
        style: { ...Rg,
            ...e.style
        }
    }));
Js.displayName = jg;
var Og = Js,
    Jc = "ToastProvider",
    [ed, _g, Mg] = fg("Toast"),
    [Gm, RC] = Zs("Toast", [Mg]),
    [Lg, ei] = Gm(Jc),
    Xm = e => {
        const {
            __scopeToast: t,
            label: n = "Notification",
            duration: o = 5e3,
            swipeDirection: r = "right",
            swipeThreshold: a = 50,
            children: s
        } = e, [i, l] = w.useState(null), [c, d] = w.useState(0), p = w.useRef(!1), m = w.useRef(!1);
        return n.trim() || console.error(`Invalid prop \`label\` supplied to \`${Jc}\`. Expected non-empty \`string\`.`), g.jsx(ed.Provider, {
            scope: t,
            children: g.jsx(Lg, {
                scope: t,
                label: n,
                duration: o,
                swipeDirection: r,
                swipeThreshold: a,
                toastCount: c,
                viewport: i,
                onViewportChange: l,
                onToastAdd: w.useCallback(() => d(u => u + 1), []),
                onToastRemove: w.useCallback(() => d(u => u - 1), []),
                isFocusedToastEscapeKeyDownRef: p,
                isClosePausedRef: m,
                children: s
            })
        })
    };
Xm.displayName = Jc;
var qm = "ToastViewport",
    Bg = ["F8"],
    Ul = "toast.viewportPause",
    Vl = "toast.viewportResume",
    Zm = w.forwardRef((e, t) => {
        const {
            __scopeToast: n,
            hotkey: o = Bg,
            label: r = "Notifications ({hotkey})",
            ...a
        } = e, s = ei(qm, n), i = _g(n), l = w.useRef(null), c = w.useRef(null), d = w.useRef(null), p = w.useRef(null), m = It(t, p, s.onViewportChange), u = o.join("+").replace(/Key/g, "").replace(/Digit/g, ""), C = s.toastCount > 0;
        w.useEffect(() => {
            const y = h => {
                var x;
                o.length !== 0 && o.every(S => h[S] || h.code === S) && ((x = p.current) == null || x.focus())
            };
            return document.addEventListener("keydown", y), () => document.removeEventListener("keydown", y)
        }, [o]), w.useEffect(() => {
            const y = l.current,
                h = p.current;
            if (C && y && h) {
                const f = () => {
                        if (!s.isClosePausedRef.current) {
                            const E = new CustomEvent(Ul);
                            h.dispatchEvent(E), s.isClosePausedRef.current = !0
                        }
                    },
                    x = () => {
                        if (s.isClosePausedRef.current) {
                            const E = new CustomEvent(Vl);
                            h.dispatchEvent(E), s.isClosePausedRef.current = !1
                        }
                    },
                    S = E => {
                        !y.contains(E.relatedTarget) && x()
                    },
                    I = () => {
                        y.contains(document.activeElement) || x()
                    };
                return y.addEventListener("focusin", f), y.addEventListener("focusout", S), y.addEventListener("pointermove", f), y.addEventListener("pointerleave", I), window.addEventListener("blur", f), window.addEventListener("focus", x), () => {
                    y.removeEventListener("focusin", f), y.removeEventListener("focusout", S), y.removeEventListener("pointermove", f), y.removeEventListener("pointerleave", I), window.removeEventListener("blur", f), window.removeEventListener("focus", x)
                }
            }
        }, [C, s.isClosePausedRef]);
        const v = w.useCallback(({
            tabbingDirection: y
        }) => {
            const f = i().map(x => {
                const S = x.ref.current,
                    I = [S, ...qg(S)];
                return y === "forwards" ? I : I.reverse()
            });
            return (y === "forwards" ? f.reverse() : f).flat()
        }, [i]);
        return w.useEffect(() => {
            const y = p.current;
            if (y) {
                const h = f => {
                    var I, E, N;
                    const x = f.altKey || f.ctrlKey || f.metaKey;
                    if (f.key === "Tab" && !x) {
                        const A = document.activeElement,
                            j = f.shiftKey;
                        if (f.target === y && j) {
                            (I = c.current) == null || I.focus();
                            return
                        }
                        const L = v({
                                tabbingDirection: j ? "backwards" : "forwards"
                            }),
                            Q = L.findIndex(O => O === A);
                        Hi(L.slice(Q + 1)) ? f.preventDefault() : j ? (E = c.current) == null || E.focus() : (N = d.current) == null || N.focus()
                    }
                };
                return y.addEventListener("keydown", h), () => y.removeEventListener("keydown", h)
            }
        }, [i, v]), g.jsxs(Ig, {
            ref: l,
            role: "region",
            "aria-label": r.replace("{hotkey}", u),
            tabIndex: -1,
            style: {
                pointerEvents: C ? void 0 : "none"
            },
            children: [C && g.jsx(Hl, {
                ref: c,
                onFocusFromOutsideViewport: () => {
                    const y = v({
                        tabbingDirection: "forwards"
                    });
                    Hi(y)
                }
            }), g.jsx(ed.Slot, {
                scope: n,
                children: g.jsx(Qe.ol, {
                    tabIndex: -1,
                    ...a,
                    ref: m
                })
            }), C && g.jsx(Hl, {
                ref: d,
                onFocusFromOutsideViewport: () => {
                    const y = v({
                        tabbingDirection: "backwards"
                    });
                    Hi(y)
                }
            })]
        })
    });
Zm.displayName = qm;
var Jm = "ToastFocusProxy",
    Hl = w.forwardRef((e, t) => {
        const {
            __scopeToast: n,
            onFocusFromOutsideViewport: o,
            ...r
        } = e, a = ei(Jm, n);
        return g.jsx(Js, {
            "aria-hidden": !0,
            tabIndex: 0,
            ...r,
            ref: t,
            style: {
                position: "fixed"
            },
            onFocus: s => {
                var c;
                const i = s.relatedTarget;
                !((c = a.viewport) != null && c.contains(i)) && o()
            }
        })
    });
Hl.displayName = Jm;
var ma = "Toast",
    Fg = "toast.swipeStart",
    zg = "toast.swipeMove",
    $g = "toast.swipeCancel",
    Ug = "toast.swipeEnd",
    eh = w.forwardRef((e, t) => {
        const {
            forceMount: n,
            open: o,
            defaultOpen: r,
            onOpenChange: a,
            ...s
        } = e, [i, l] = Ag({
            prop: o,
            defaultProp: r ? ? !0,
            onChange: a,
            caller: ma
        });
        return g.jsx(Zc, {
            present: n || i,
            children: g.jsx(Wg, {
                open: i,
                ...s,
                ref: t,
                onClose: () => l(!1),
                onPause: On(e.onPause),
                onResume: On(e.onResume),
                onSwipeStart: ve(e.onSwipeStart, c => {
                    c.currentTarget.setAttribute("data-swipe", "start")
                }),
                onSwipeMove: ve(e.onSwipeMove, c => {
                    const {
                        x: d,
                        y: p
                    } = c.detail.delta;
                    c.currentTarget.setAttribute("data-swipe", "move"), c.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${d}px`), c.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${p}px`)
                }),
                onSwipeCancel: ve(e.onSwipeCancel, c => {
                    c.currentTarget.setAttribute("data-swipe", "cancel"), c.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), c.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), c.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"), c.currentTarget.style.removeProperty("--radix-toast-swipe-end-y")
                }),
                onSwipeEnd: ve(e.onSwipeEnd, c => {
                    const {
                        x: d,
                        y: p
                    } = c.detail.delta;
                    c.currentTarget.setAttribute("data-swipe", "end"), c.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), c.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), c.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${d}px`), c.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${p}px`), l(!1)
                })
            })
        })
    });
eh.displayName = ma;
var [Vg, Hg] = Gm(ma, {
    onClose() {}
}), Wg = w.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        type: o = "foreground",
        duration: r,
        open: a,
        onClose: s,
        onEscapeKeyDown: i,
        onPause: l,
        onResume: c,
        onSwipeStart: d,
        onSwipeMove: p,
        onSwipeCancel: m,
        onSwipeEnd: u,
        ...C
    } = e, v = ei(ma, n), [y, h] = w.useState(null), f = It(t, O => h(O)), x = w.useRef(null), S = w.useRef(null), I = r || v.duration, E = w.useRef(0), N = w.useRef(I), A = w.useRef(0), {
        onToastAdd: j,
        onToastRemove: R
    } = v, F = On(() => {
        var G;
        (y == null ? void 0 : y.contains(document.activeElement)) && ((G = v.viewport) == null || G.focus()), s()
    }), L = w.useCallback(O => {
        !O || O === 1 / 0 || (window.clearTimeout(A.current), E.current = new Date().getTime(), A.current = window.setTimeout(F, O))
    }, [F]);
    w.useEffect(() => {
        const O = v.viewport;
        if (O) {
            const G = () => {
                    L(N.current), c == null || c()
                },
                z = () => {
                    const V = new Date().getTime() - E.current;
                    N.current = N.current - V, window.clearTimeout(A.current), l == null || l()
                };
            return O.addEventListener(Ul, z), O.addEventListener(Vl, G), () => {
                O.removeEventListener(Ul, z), O.removeEventListener(Vl, G)
            }
        }
    }, [v.viewport, I, l, c, L]), w.useEffect(() => {
        a && !v.isClosePausedRef.current && L(I)
    }, [a, I, v.isClosePausedRef, L]), w.useEffect(() => (j(), () => R()), [j, R]);
    const Q = w.useMemo(() => y ? ih(y) : null, [y]);
    return v.viewport ? g.jsxs(g.Fragment, {
        children: [Q && g.jsx(Qg, {
            __scopeToast: n,
            role: "status",
            "aria-live": o === "foreground" ? "assertive" : "polite",
            "aria-atomic": !0,
            children: Q
        }), g.jsx(Vg, {
            scope: n,
            onClose: F,
            children: fa.createPortal(g.jsx(ed.ItemSlot, {
                scope: n,
                children: g.jsx(Sg, {
                    asChild: !0,
                    onEscapeKeyDown: ve(i, () => {
                        v.isFocusedToastEscapeKeyDownRef.current || F(), v.isFocusedToastEscapeKeyDownRef.current = !1
                    }),
                    children: g.jsx(Qe.li, {
                        role: "status",
                        "aria-live": "off",
                        "aria-atomic": !0,
                        tabIndex: 0,
                        "data-state": a ? "open" : "closed",
                        "data-swipe-direction": v.swipeDirection,
                        ...C,
                        ref: f,
                        style: {
                            userSelect: "none",
                            touchAction: "none",
                            ...e.style
                        },
                        onKeyDown: ve(e.onKeyDown, O => {
                            O.key === "Escape" && (i == null || i(O.nativeEvent), O.nativeEvent.defaultPrevented || (v.isFocusedToastEscapeKeyDownRef.current = !0, F()))
                        }),
                        onPointerDown: ve(e.onPointerDown, O => {
                            O.button === 0 && (x.current = {
                                x: O.clientX,
                                y: O.clientY
                            })
                        }),
                        onPointerMove: ve(e.onPointerMove, O => {
                            if (!x.current) return;
                            const G = O.clientX - x.current.x,
                                z = O.clientY - x.current.y,
                                V = !!S.current,
                                b = ["left", "right"].includes(v.swipeDirection),
                                P = ["left", "up"].includes(v.swipeDirection) ? Math.min : Math.max,
                                _ = b ? P(0, G) : 0,
                                H = b ? 0 : P(0, z),
                                B = O.pointerType === "touch" ? 10 : 2,
                                K = {
                                    x: _,
                                    y: H
                                },
                                X = {
                                    originalEvent: O,
                                    delta: K
                                };
                            V ? (S.current = K, Ba(zg, p, X, {
                                discrete: !1
                            })) : Mu(K, v.swipeDirection, B) ? (S.current = K, Ba(Fg, d, X, {
                                discrete: !1
                            }), O.target.setPointerCapture(O.pointerId)) : (Math.abs(G) > B || Math.abs(z) > B) && (x.current = null)
                        }),
                        onPointerUp: ve(e.onPointerUp, O => {
                            const G = S.current,
                                z = O.target;
                            if (z.hasPointerCapture(O.pointerId) && z.releasePointerCapture(O.pointerId), S.current = null, x.current = null, G) {
                                const V = O.currentTarget,
                                    b = {
                                        originalEvent: O,
                                        delta: G
                                    };
                                Mu(G, v.swipeDirection, v.swipeThreshold) ? Ba(Ug, u, b, {
                                    discrete: !0
                                }) : Ba($g, m, b, {
                                    discrete: !0
                                }), V.addEventListener("click", P => P.preventDefault(), {
                                    once: !0
                                })
                            }
                        })
                    })
                })
            }), v.viewport)
        })]
    }) : null
}), Qg = e => {
    const {
        __scopeToast: t,
        children: n,
        ...o
    } = e, r = ei(ma, t), [a, s] = w.useState(!1), [i, l] = w.useState(!1);
    return Gg(() => s(!0)), w.useEffect(() => {
        const c = window.setTimeout(() => l(!0), 1e3);
        return () => window.clearTimeout(c)
    }, []), i ? null : g.jsx(Ym, {
        asChild: !0,
        children: g.jsx(Js, { ...o,
            children: a && g.jsxs(g.Fragment, {
                children: [r.label, " ", n]
            })
        })
    })
}, Kg = "ToastTitle", th = w.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        ...o
    } = e;
    return g.jsx(Qe.div, { ...o,
        ref: t
    })
});
th.displayName = Kg;
var Yg = "ToastDescription",
    nh = w.forwardRef((e, t) => {
        const {
            __scopeToast: n,
            ...o
        } = e;
        return g.jsx(Qe.div, { ...o,
            ref: t
        })
    });
nh.displayName = Yg;
var oh = "ToastAction",
    rh = w.forwardRef((e, t) => {
        const {
            altText: n,
            ...o
        } = e;
        return n.trim() ? g.jsx(sh, {
            altText: n,
            asChild: !0,
            children: g.jsx(td, { ...o,
                ref: t
            })
        }) : (console.error(`Invalid prop \`altText\` supplied to \`${oh}\`. Expected non-empty \`string\`.`), null)
    });
rh.displayName = oh;
var ah = "ToastClose",
    td = w.forwardRef((e, t) => {
        const {
            __scopeToast: n,
            ...o
        } = e, r = Hg(ah, n);
        return g.jsx(sh, {
            asChild: !0,
            children: g.jsx(Qe.button, {
                type: "button",
                ...o,
                ref: t,
                onClick: ve(e.onClick, r.onClose)
            })
        })
    });
td.displayName = ah;
var sh = w.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        altText: o,
        ...r
    } = e;
    return g.jsx(Qe.div, {
        "data-radix-toast-announce-exclude": "",
        "data-radix-toast-announce-alt": o || void 0,
        ...r,
        ref: t
    })
});

function ih(e) {
    const t = [];
    return Array.from(e.childNodes).forEach(o => {
        if (o.nodeType === o.TEXT_NODE && o.textContent && t.push(o.textContent), Xg(o)) {
            const r = o.ariaHidden || o.hidden || o.style.display === "none",
                a = o.dataset.radixToastAnnounceExclude === "";
            if (!r)
                if (a) {
                    const s = o.dataset.radixToastAnnounceAlt;
                    s && t.push(s)
                } else t.push(...ih(o))
        }
    }), t
}

function Ba(e, t, n, {
    discrete: o
}) {
    const r = n.originalEvent.currentTarget,
        a = new CustomEvent(e, {
            bubbles: !0,
            cancelable: !0,
            detail: n
        });
    t && r.addEventListener(e, t, {
        once: !0
    }), o ? Hm(r, a) : r.dispatchEvent(a)
}
var Mu = (e, t, n = 0) => {
    const o = Math.abs(e.x),
        r = Math.abs(e.y),
        a = o > r;
    return t === "left" || t === "right" ? a && o > n : !a && r > n
};

function Gg(e = () => {}) {
    const t = On(e);
    _n(() => {
        let n = 0,
            o = 0;
        return n = window.requestAnimationFrame(() => o = window.requestAnimationFrame(t)), () => {
            window.cancelAnimationFrame(n), window.cancelAnimationFrame(o)
        }
    }, [t])
}

function Xg(e) {
    return e.nodeType === e.ELEMENT_NODE
}

function qg(e) {
    const t = [],
        n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
            acceptNode: o => {
                const r = o.tagName === "INPUT" && o.type === "hidden";
                return o.disabled || o.hidden || r ? NodeFilter.FILTER_SKIP : o.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
            }
        });
    for (; n.nextNode();) t.push(n.currentNode);
    return t
}

function Hi(e) {
    const t = document.activeElement;
    return e.some(n => n === t ? !0 : (n.focus(), document.activeElement !== t))
}
var Zg = Xm,
    lh = Zm,
    ch = eh,
    dh = th,
    uh = nh,
    ph = rh,
    fh = td;

function mh(e) {
    var t, n, o = "";
    if (typeof e == "string" || typeof e == "number") o += e;
    else if (typeof e == "object")
        if (Array.isArray(e)) {
            var r = e.length;
            for (t = 0; t < r; t++) e[t] && (n = mh(e[t])) && (o && (o += " "), o += n)
        } else
            for (n in e) e[n] && (o && (o += " "), o += n);
    return o
}

function hh() {
    for (var e, t, n = 0, o = "", r = arguments.length; n < r; n++)(e = arguments[n]) && (t = mh(e)) && (o && (o += " "), o += t);
    return o
}
const Lu = e => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e,
    Bu = hh,
    nd = (e, t) => n => {
        var o;
        if ((t == null ? void 0 : t.variants) == null) return Bu(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
        const {
            variants: r,
            defaultVariants: a
        } = t, s = Object.keys(r).map(c => {
            const d = n == null ? void 0 : n[c],
                p = a == null ? void 0 : a[c];
            if (d === null) return null;
            const m = Lu(d) || Lu(p);
            return r[c][m]
        }), i = n && Object.entries(n).reduce((c, d) => {
            let [p, m] = d;
            return m === void 0 || (c[p] = m), c
        }, {}), l = t == null || (o = t.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((c, d) => {
            let {
                class: p,
                className: m,
                ...u
            } = d;
            return Object.entries(u).every(C => {
                let [v, y] = C;
                return Array.isArray(y) ? y.includes({ ...a,
                    ...i
                }[v]) : { ...a,
                    ...i
                }[v] === y
            }) ? [...c, p, m] : c
        }, []);
        return Bu(e, s, l, n == null ? void 0 : n.class, n == null ? void 0 : n.className)
    };
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jg = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
    xh = (...e) => e.filter((t, n, o) => !!t && t.trim() !== "" && o.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var e0 = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const t0 = w.forwardRef(({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: n = 2,
    absoluteStrokeWidth: o,
    className: r = "",
    children: a,
    iconNode: s,
    ...i
}, l) => w.createElement("svg", {
    ref: l,
    ...e0,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: o ? Number(n) * 24 / Number(t) : n,
    className: xh("lucide", r),
    ...i
}, [...s.map(([c, d]) => w.createElement(c, d)), ...Array.isArray(a) ? a : [a]]));
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lt = (e, t) => {
    const n = w.forwardRef(({
        className: o,
        ...r
    }, a) => w.createElement(t0, {
        ref: a,
        iconNode: t,
        className: xh(`lucide-${Jg(e)}`, o),
        ...r
    }));
    return n.displayName = `${e}`, n
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const n0 = Lt("Calendar", [
    ["path", {
        d: "M8 2v4",
        key: "1cmpym"
    }],
    ["path", {
        d: "M16 2v4",
        key: "4m81vk"
    }],
    ["rect", {
        width: "18",
        height: "18",
        x: "3",
        y: "4",
        rx: "2",
        key: "1hopcy"
    }],
    ["path", {
        d: "M3 10h18",
        key: "8toen8"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const De = Lt("CircleCheckBig", [
    ["path", {
        d: "M21.801 10A10 10 0 1 1 17 3.335",
        key: "yps3ct"
    }],
    ["path", {
        d: "m9 11 3 3L22 4",
        key: "1pflzl"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const o0 = Lt("CreditCard", [
    ["rect", {
        width: "20",
        height: "14",
        x: "2",
        y: "5",
        rx: "2",
        key: "ynyp8z"
    }],
    ["line", {
        x1: "2",
        x2: "22",
        y1: "10",
        y2: "10",
        key: "1b3vmo"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fu = Lt("Sparkles", [
    ["path", {
        d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
        key: "4pj2yx"
    }],
    ["path", {
        d: "M20 3v4",
        key: "1olli1"
    }],
    ["path", {
        d: "M22 5h-4",
        key: "1gvqau"
    }],
    ["path", {
        d: "M4 17v2",
        key: "vumght"
    }],
    ["path", {
        d: "M5 18H3",
        key: "zchphs"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const r0 = Lt("Star", [
    ["path", {
        d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
        key: "r04s7s"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const a0 = Lt("Truck", [
    ["path", {
        d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",
        key: "wrbu53"
    }],
    ["path", {
        d: "M15 18H9",
        key: "1lyqi6"
    }],
    ["path", {
        d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
        key: "lysw3i"
    }],
    ["circle", {
        cx: "17",
        cy: "18",
        r: "2",
        key: "332jqn"
    }],
    ["circle", {
        cx: "7",
        cy: "18",
        r: "2",
        key: "19iecd"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const s0 = Lt("Upload", [
    ["path", {
        d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
        key: "ih7n3h"
    }],
    ["polyline", {
        points: "17 8 12 3 7 8",
        key: "t8dd8p"
    }],
    ["line", {
        x1: "12",
        x2: "12",
        y1: "3",
        y2: "15",
        key: "widbto"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const i0 = Lt("Users", [
    ["path", {
        d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
        key: "1yyitq"
    }],
    ["circle", {
        cx: "9",
        cy: "7",
        r: "4",
        key: "nufk8"
    }],
    ["path", {
        d: "M22 21v-2a4 4 0 0 0-3-3.87",
        key: "kshegd"
    }],
    ["path", {
        d: "M16 3.13a4 4 0 0 1 0 7.75",
        key: "1da9ce"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const l0 = Lt("Utensils", [
    ["path", {
        d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2",
        key: "cjf0a3"
    }],
    ["path", {
        d: "M7 2v20",
        key: "1473qp"
    }],
    ["path", {
        d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7",
        key: "j28e5"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const c0 = Lt("X", [
        ["path", {
            d: "M18 6 6 18",
            key: "1bl5f8"
        }],
        ["path", {
            d: "m6 6 12 12",
            key: "d8bk6v"
        }]
    ]),
    od = "-",
    d0 = e => {
        const t = p0(e),
            {
                conflictingClassGroups: n,
                conflictingClassGroupModifiers: o
            } = e;
        return {
            getClassGroupId: s => {
                const i = s.split(od);
                return i[0] === "" && i.length !== 1 && i.shift(), vh(i, t) || u0(s)
            },
            getConflictingClassGroupIds: (s, i) => {
                const l = n[s] || [];
                return i && o[s] ? [...l, ...o[s]] : l
            }
        }
    },
    vh = (e, t) => {
        var s;
        if (e.length === 0) return t.classGroupId;
        const n = e[0],
            o = t.nextPart.get(n),
            r = o ? vh(e.slice(1), o) : void 0;
        if (r) return r;
        if (t.validators.length === 0) return;
        const a = e.join(od);
        return (s = t.validators.find(({
            validator: i
        }) => i(a))) == null ? void 0 : s.classGroupId
    },
    zu = /^\[(.+)\]$/,
    u0 = e => {
        if (zu.test(e)) {
            const t = zu.exec(e)[1],
                n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
            if (n) return "arbitrary.." + n
        }
    },
    p0 = e => {
        const {
            theme: t,
            prefix: n
        } = e, o = {
            nextPart: new Map,
            validators: []
        };
        return m0(Object.entries(e.classGroups), n).forEach(([a, s]) => {
            Wl(s, o, a, t)
        }), o
    },
    Wl = (e, t, n, o) => {
        e.forEach(r => {
            if (typeof r == "string") {
                const a = r === "" ? t : $u(t, r);
                a.classGroupId = n;
                return
            }
            if (typeof r == "function") {
                if (f0(r)) {
                    Wl(r(o), t, n, o);
                    return
                }
                t.validators.push({
                    validator: r,
                    classGroupId: n
                });
                return
            }
            Object.entries(r).forEach(([a, s]) => {
                Wl(s, $u(t, a), n, o)
            })
        })
    },
    $u = (e, t) => {
        let n = e;
        return t.split(od).forEach(o => {
            n.nextPart.has(o) || n.nextPart.set(o, {
                nextPart: new Map,
                validators: []
            }), n = n.nextPart.get(o)
        }), n
    },
    f0 = e => e.isThemeGetter,
    m0 = (e, t) => t ? e.map(([n, o]) => {
        const r = o.map(a => typeof a == "string" ? t + a : typeof a == "object" ? Object.fromEntries(Object.entries(a).map(([s, i]) => [t + s, i])) : a);
        return [n, r]
    }) : e,
    h0 = e => {
        if (e < 1) return {
            get: () => {},
            set: () => {}
        };
        let t = 0,
            n = new Map,
            o = new Map;
        const r = (a, s) => {
            n.set(a, s), t++, t > e && (t = 0, o = n, n = new Map)
        };
        return {
            get(a) {
                let s = n.get(a);
                if (s !== void 0) return s;
                if ((s = o.get(a)) !== void 0) return r(a, s), s
            },
            set(a, s) {
                n.has(a) ? n.set(a, s) : r(a, s)
            }
        }
    },
    gh = "!",
    x0 = e => {
        const {
            separator: t,
            experimentalParseClassName: n
        } = e, o = t.length === 1, r = t[0], a = t.length, s = i => {
            const l = [];
            let c = 0,
                d = 0,
                p;
            for (let y = 0; y < i.length; y++) {
                let h = i[y];
                if (c === 0) {
                    if (h === r && (o || i.slice(y, y + a) === t)) {
                        l.push(i.slice(d, y)), d = y + a;
                        continue
                    }
                    if (h === "/") {
                        p = y;
                        continue
                    }
                }
                h === "[" ? c++ : h === "]" && c--
            }
            const m = l.length === 0 ? i : i.substring(d),
                u = m.startsWith(gh),
                C = u ? m.substring(1) : m,
                v = p && p > d ? p - d : void 0;
            return {
                modifiers: l,
                hasImportantModifier: u,
                baseClassName: C,
                maybePostfixModifierPosition: v
            }
        };
        return n ? i => n({
            className: i,
            parseClassName: s
        }) : s
    },
    v0 = e => {
        if (e.length <= 1) return e;
        const t = [];
        let n = [];
        return e.forEach(o => {
            o[0] === "[" ? (t.push(...n.sort(), o), n = []) : n.push(o)
        }), t.push(...n.sort()), t
    },
    g0 = e => ({
        cache: h0(e.cacheSize),
        parseClassName: x0(e),
        ...d0(e)
    }),
    y0 = /\s+/,
    w0 = (e, t) => {
        const {
            parseClassName: n,
            getClassGroupId: o,
            getConflictingClassGroupIds: r
        } = t, a = [], s = e.trim().split(y0);
        let i = "";
        for (let l = s.length - 1; l >= 0; l -= 1) {
            const c = s[l],
                {
                    modifiers: d,
                    hasImportantModifier: p,
                    baseClassName: m,
                    maybePostfixModifierPosition: u
                } = n(c);
            let C = !!u,
                v = o(C ? m.substring(0, u) : m);
            if (!v) {
                if (!C) {
                    i = c + (i.length > 0 ? " " + i : i);
                    continue
                }
                if (v = o(m), !v) {
                    i = c + (i.length > 0 ? " " + i : i);
                    continue
                }
                C = !1
            }
            const y = v0(d).join(":"),
                h = p ? y + gh : y,
                f = h + v;
            if (a.includes(f)) continue;
            a.push(f);
            const x = r(v, C);
            for (let S = 0; S < x.length; ++S) {
                const I = x[S];
                a.push(h + I)
            }
            i = c + (i.length > 0 ? " " + i : i)
        }
        return i
    };

function C0() {
    let e = 0,
        t, n, o = "";
    for (; e < arguments.length;)(t = arguments[e++]) && (n = yh(t)) && (o && (o += " "), o += n);
    return o
}
const yh = e => {
    if (typeof e == "string") return e;
    let t, n = "";
    for (let o = 0; o < e.length; o++) e[o] && (t = yh(e[o])) && (n && (n += " "), n += t);
    return n
};

function S0(e, ...t) {
    let n, o, r, a = s;

    function s(l) {
        const c = t.reduce((d, p) => p(d), e());
        return n = g0(c), o = n.cache.get, r = n.cache.set, a = i, i(l)
    }

    function i(l) {
        const c = o(l);
        if (c) return c;
        const d = w0(l, n);
        return r(l, d), d
    }
    return function() {
        return a(C0.apply(null, arguments))
    }
}
const oe = e => {
        const t = n => n[e] || [];
        return t.isThemeGetter = !0, t
    },
    wh = /^\[(?:([a-z-]+):)?(.+)\]$/i,
    I0 = /^\d+\/\d+$/,
    E0 = new Set(["px", "full", "screen"]),
    N0 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
    k0 = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
    b0 = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,
    P0 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
    A0 = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
    Ft = e => $o(e) || E0.has(e) || I0.test(e),
    ln = e => dr(e, "length", L0),
    $o = e => !!e && !Number.isNaN(Number(e)),
    Wi = e => dr(e, "number", $o),
    Ir = e => !!e && Number.isInteger(Number(e)),
    T0 = e => e.endsWith("%") && $o(e.slice(0, -1)),
    W = e => wh.test(e),
    cn = e => N0.test(e),
    D0 = new Set(["length", "size", "percentage"]),
    R0 = e => dr(e, D0, Ch),
    j0 = e => dr(e, "position", Ch),
    O0 = new Set(["image", "url"]),
    _0 = e => dr(e, O0, F0),
    M0 = e => dr(e, "", B0),
    Er = () => !0,
    dr = (e, t, n) => {
        const o = wh.exec(e);
        return o ? o[1] ? typeof t == "string" ? o[1] === t : t.has(o[1]) : n(o[2]) : !1
    },
    L0 = e => k0.test(e) && !b0.test(e),
    Ch = () => !1,
    B0 = e => P0.test(e),
    F0 = e => A0.test(e),
    z0 = () => {
        const e = oe("colors"),
            t = oe("spacing"),
            n = oe("blur"),
            o = oe("brightness"),
            r = oe("borderColor"),
            a = oe("borderRadius"),
            s = oe("borderSpacing"),
            i = oe("borderWidth"),
            l = oe("contrast"),
            c = oe("grayscale"),
            d = oe("hueRotate"),
            p = oe("invert"),
            m = oe("gap"),
            u = oe("gradientColorStops"),
            C = oe("gradientColorStopPositions"),
            v = oe("inset"),
            y = oe("margin"),
            h = oe("opacity"),
            f = oe("padding"),
            x = oe("saturate"),
            S = oe("scale"),
            I = oe("sepia"),
            E = oe("skew"),
            N = oe("space"),
            A = oe("translate"),
            j = () => ["auto", "contain", "none"],
            R = () => ["auto", "hidden", "clip", "visible", "scroll"],
            F = () => ["auto", W, t],
            L = () => [W, t],
            Q = () => ["", Ft, ln],
            O = () => ["auto", $o, W],
            G = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"],
            z = () => ["solid", "dashed", "dotted", "double", "none"],
            V = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"],
            b = () => ["start", "end", "center", "between", "around", "evenly", "stretch"],
            P = () => ["", "0", W],
            _ = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
            H = () => [$o, W];
        return {
            cacheSize: 500,
            separator: ":",
            theme: {
                colors: [Er],
                spacing: [Ft, ln],
                blur: ["none", "", cn, W],
                brightness: H(),
                borderColor: [e],
                borderRadius: ["none", "", "full", cn, W],
                borderSpacing: L(),
                borderWidth: Q(),
                contrast: H(),
                grayscale: P(),
                hueRotate: H(),
                invert: P(),
                gap: L(),
                gradientColorStops: [e],
                gradientColorStopPositions: [T0, ln],
                inset: F(),
                margin: F(),
                opacity: H(),
                padding: L(),
                saturate: H(),
                scale: H(),
                sepia: P(),
                skew: H(),
                space: L(),
                translate: L()
            },
            classGroups: {
                aspect: [{
                    aspect: ["auto", "square", "video", W]
                }],
                container: ["container"],
                columns: [{
                    columns: [cn]
                }],
                "break-after": [{
                    "break-after": _()
                }],
                "break-before": [{
                    "break-before": _()
                }],
                "break-inside": [{
                    "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
                }],
                "box-decoration": [{
                    "box-decoration": ["slice", "clone"]
                }],
                box: [{
                    box: ["border", "content"]
                }],
                display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
                float: [{
                    float: ["right", "left", "none", "start", "end"]
                }],
                clear: [{
                    clear: ["left", "right", "both", "none", "start", "end"]
                }],
                isolation: ["isolate", "isolation-auto"],
                "object-fit": [{
                    object: ["contain", "cover", "fill", "none", "scale-down"]
                }],
                "object-position": [{
                    object: [...G(), W]
                }],
                overflow: [{
                    overflow: R()
                }],
                "overflow-x": [{
                    "overflow-x": R()
                }],
                "overflow-y": [{
                    "overflow-y": R()
                }],
                overscroll: [{
                    overscroll: j()
                }],
                "overscroll-x": [{
                    "overscroll-x": j()
                }],
                "overscroll-y": [{
                    "overscroll-y": j()
                }],
                position: ["static", "fixed", "absolute", "relative", "sticky"],
                inset: [{
                    inset: [v]
                }],
                "inset-x": [{
                    "inset-x": [v]
                }],
                "inset-y": [{
                    "inset-y": [v]
                }],
                start: [{
                    start: [v]
                }],
                end: [{
                    end: [v]
                }],
                top: [{
                    top: [v]
                }],
                right: [{
                    right: [v]
                }],
                bottom: [{
                    bottom: [v]
                }],
                left: [{
                    left: [v]
                }],
                visibility: ["visible", "invisible", "collapse"],
                z: [{
                    z: ["auto", Ir, W]
                }],
                basis: [{
                    basis: F()
                }],
                "flex-direction": [{
                    flex: ["row", "row-reverse", "col", "col-reverse"]
                }],
                "flex-wrap": [{
                    flex: ["wrap", "wrap-reverse", "nowrap"]
                }],
                flex: [{
                    flex: ["1", "auto", "initial", "none", W]
                }],
                grow: [{
                    grow: P()
                }],
                shrink: [{
                    shrink: P()
                }],
                order: [{
                    order: ["first", "last", "none", Ir, W]
                }],
                "grid-cols": [{
                    "grid-cols": [Er]
                }],
                "col-start-end": [{
                    col: ["auto", {
                        span: ["full", Ir, W]
                    }, W]
                }],
                "col-start": [{
                    "col-start": O()
                }],
                "col-end": [{
                    "col-end": O()
                }],
                "grid-rows": [{
                    "grid-rows": [Er]
                }],
                "row-start-end": [{
                    row: ["auto", {
                        span: [Ir, W]
                    }, W]
                }],
                "row-start": [{
                    "row-start": O()
                }],
                "row-end": [{
                    "row-end": O()
                }],
                "grid-flow": [{
                    "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
                }],
                "auto-cols": [{
                    "auto-cols": ["auto", "min", "max", "fr", W]
                }],
                "auto-rows": [{
                    "auto-rows": ["auto", "min", "max", "fr", W]
                }],
                gap: [{
                    gap: [m]
                }],
                "gap-x": [{
                    "gap-x": [m]
                }],
                "gap-y": [{
                    "gap-y": [m]
                }],
                "justify-content": [{
                    justify: ["normal", ...b()]
                }],
                "justify-items": [{
                    "justify-items": ["start", "end", "center", "stretch"]
                }],
                "justify-self": [{
                    "justify-self": ["auto", "start", "end", "center", "stretch"]
                }],
                "align-content": [{
                    content: ["normal", ...b(), "baseline"]
                }],
                "align-items": [{
                    items: ["start", "end", "center", "baseline", "stretch"]
                }],
                "align-self": [{
                    self: ["auto", "start", "end", "center", "stretch", "baseline"]
                }],
                "place-content": [{
                    "place-content": [...b(), "baseline"]
                }],
                "place-items": [{
                    "place-items": ["start", "end", "center", "baseline", "stretch"]
                }],
                "place-self": [{
                    "place-self": ["auto", "start", "end", "center", "stretch"]
                }],
                p: [{
                    p: [f]
                }],
                px: [{
                    px: [f]
                }],
                py: [{
                    py: [f]
                }],
                ps: [{
                    ps: [f]
                }],
                pe: [{
                    pe: [f]
                }],
                pt: [{
                    pt: [f]
                }],
                pr: [{
                    pr: [f]
                }],
                pb: [{
                    pb: [f]
                }],
                pl: [{
                    pl: [f]
                }],
                m: [{
                    m: [y]
                }],
                mx: [{
                    mx: [y]
                }],
                my: [{
                    my: [y]
                }],
                ms: [{
                    ms: [y]
                }],
                me: [{
                    me: [y]
                }],
                mt: [{
                    mt: [y]
                }],
                mr: [{
                    mr: [y]
                }],
                mb: [{
                    mb: [y]
                }],
                ml: [{
                    ml: [y]
                }],
                "space-x": [{
                    "space-x": [N]
                }],
                "space-x-reverse": ["space-x-reverse"],
                "space-y": [{
                    "space-y": [N]
                }],
                "space-y-reverse": ["space-y-reverse"],
                w: [{
                    w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", W, t]
                }],
                "min-w": [{
                    "min-w": [W, t, "min", "max", "fit"]
                }],
                "max-w": [{
                    "max-w": [W, t, "none", "full", "min", "max", "fit", "prose", {
                        screen: [cn]
                    }, cn]
                }],
                h: [{
                    h: [W, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
                }],
                "min-h": [{
                    "min-h": [W, t, "min", "max", "fit", "svh", "lvh", "dvh"]
                }],
                "max-h": [{
                    "max-h": [W, t, "min", "max", "fit", "svh", "lvh", "dvh"]
                }],
                size: [{
                    size: [W, t, "auto", "min", "max", "fit"]
                }],
                "font-size": [{
                    text: ["base", cn, ln]
                }],
                "font-smoothing": ["antialiased", "subpixel-antialiased"],
                "font-style": ["italic", "not-italic"],
                "font-weight": [{
                    font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", Wi]
                }],
                "font-family": [{
                    font: [Er]
                }],
                "fvn-normal": ["normal-nums"],
                "fvn-ordinal": ["ordinal"],
                "fvn-slashed-zero": ["slashed-zero"],
                "fvn-figure": ["lining-nums", "oldstyle-nums"],
                "fvn-spacing": ["proportional-nums", "tabular-nums"],
                "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
                tracking: [{
                    tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", W]
                }],
                "line-clamp": [{
                    "line-clamp": ["none", $o, Wi]
                }],
                leading: [{
                    leading: ["none", "tight", "snug", "normal", "relaxed", "loose", Ft, W]
                }],
                "list-image": [{
                    "list-image": ["none", W]
                }],
                "list-style-type": [{
                    list: ["none", "disc", "decimal", W]
                }],
                "list-style-position": [{
                    list: ["inside", "outside"]
                }],
                "placeholder-color": [{
                    placeholder: [e]
                }],
                "placeholder-opacity": [{
                    "placeholder-opacity": [h]
                }],
                "text-alignment": [{
                    text: ["left", "center", "right", "justify", "start", "end"]
                }],
                "text-color": [{
                    text: [e]
                }],
                "text-opacity": [{
                    "text-opacity": [h]
                }],
                "text-decoration": ["underline", "overline", "line-through", "no-underline"],
                "text-decoration-style": [{
                    decoration: [...z(), "wavy"]
                }],
                "text-decoration-thickness": [{
                    decoration: ["auto", "from-font", Ft, ln]
                }],
                "underline-offset": [{
                    "underline-offset": ["auto", Ft, W]
                }],
                "text-decoration-color": [{
                    decoration: [e]
                }],
                "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
                "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
                "text-wrap": [{
                    text: ["wrap", "nowrap", "balance", "pretty"]
                }],
                indent: [{
                    indent: L()
                }],
                "vertical-align": [{
                    align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", W]
                }],
                whitespace: [{
                    whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
                }],
                break: [{
                    break: ["normal", "words", "all", "keep"]
                }],
                hyphens: [{
                    hyphens: ["none", "manual", "auto"]
                }],
                content: [{
                    content: ["none", W]
                }],
                "bg-attachment": [{
                    bg: ["fixed", "local", "scroll"]
                }],
                "bg-clip": [{
                    "bg-clip": ["border", "padding", "content", "text"]
                }],
                "bg-opacity": [{
                    "bg-opacity": [h]
                }],
                "bg-origin": [{
                    "bg-origin": ["border", "padding", "content"]
                }],
                "bg-position": [{
                    bg: [...G(), j0]
                }],
                "bg-repeat": [{
                    bg: ["no-repeat", {
                        repeat: ["", "x", "y", "round", "space"]
                    }]
                }],
                "bg-size": [{
                    bg: ["auto", "cover", "contain", R0]
                }],
                "bg-image": [{
                    bg: ["none", {
                        "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                    }, _0]
                }],
                "bg-color": [{
                    bg: [e]
                }],
                "gradient-from-pos": [{
                    from: [C]
                }],
                "gradient-via-pos": [{
                    via: [C]
                }],
                "gradient-to-pos": [{
                    to: [C]
                }],
                "gradient-from": [{
                    from: [u]
                }],
                "gradient-via": [{
                    via: [u]
                }],
                "gradient-to": [{
                    to: [u]
                }],
                rounded: [{
                    rounded: [a]
                }],
                "rounded-s": [{
                    "rounded-s": [a]
                }],
                "rounded-e": [{
                    "rounded-e": [a]
                }],
                "rounded-t": [{
                    "rounded-t": [a]
                }],
                "rounded-r": [{
                    "rounded-r": [a]
                }],
                "rounded-b": [{
                    "rounded-b": [a]
                }],
                "rounded-l": [{
                    "rounded-l": [a]
                }],
                "rounded-ss": [{
                    "rounded-ss": [a]
                }],
                "rounded-se": [{
                    "rounded-se": [a]
                }],
                "rounded-ee": [{
                    "rounded-ee": [a]
                }],
                "rounded-es": [{
                    "rounded-es": [a]
                }],
                "rounded-tl": [{
                    "rounded-tl": [a]
                }],
                "rounded-tr": [{
                    "rounded-tr": [a]
                }],
                "rounded-br": [{
                    "rounded-br": [a]
                }],
                "rounded-bl": [{
                    "rounded-bl": [a]
                }],
                "border-w": [{
                    border: [i]
                }],
                "border-w-x": [{
                    "border-x": [i]
                }],
                "border-w-y": [{
                    "border-y": [i]
                }],
                "border-w-s": [{
                    "border-s": [i]
                }],
                "border-w-e": [{
                    "border-e": [i]
                }],
                "border-w-t": [{
                    "border-t": [i]
                }],
                "border-w-r": [{
                    "border-r": [i]
                }],
                "border-w-b": [{
                    "border-b": [i]
                }],
                "border-w-l": [{
                    "border-l": [i]
                }],
                "border-opacity": [{
                    "border-opacity": [h]
                }],
                "border-style": [{
                    border: [...z(), "hidden"]
                }],
                "divide-x": [{
                    "divide-x": [i]
                }],
                "divide-x-reverse": ["divide-x-reverse"],
                "divide-y": [{
                    "divide-y": [i]
                }],
                "divide-y-reverse": ["divide-y-reverse"],
                "divide-opacity": [{
                    "divide-opacity": [h]
                }],
                "divide-style": [{
                    divide: z()
                }],
                "border-color": [{
                    border: [r]
                }],
                "border-color-x": [{
                    "border-x": [r]
                }],
                "border-color-y": [{
                    "border-y": [r]
                }],
                "border-color-s": [{
                    "border-s": [r]
                }],
                "border-color-e": [{
                    "border-e": [r]
                }],
                "border-color-t": [{
                    "border-t": [r]
                }],
                "border-color-r": [{
                    "border-r": [r]
                }],
                "border-color-b": [{
                    "border-b": [r]
                }],
                "border-color-l": [{
                    "border-l": [r]
                }],
                "divide-color": [{
                    divide: [r]
                }],
                "outline-style": [{
                    outline: ["", ...z()]
                }],
                "outline-offset": [{
                    "outline-offset": [Ft, W]
                }],
                "outline-w": [{
                    outline: [Ft, ln]
                }],
                "outline-color": [{
                    outline: [e]
                }],
                "ring-w": [{
                    ring: Q()
                }],
                "ring-w-inset": ["ring-inset"],
                "ring-color": [{
                    ring: [e]
                }],
                "ring-opacity": [{
                    "ring-opacity": [h]
                }],
                "ring-offset-w": [{
                    "ring-offset": [Ft, ln]
                }],
                "ring-offset-color": [{
                    "ring-offset": [e]
                }],
                shadow: [{
                    shadow: ["", "inner", "none", cn, M0]
                }],
                "shadow-color": [{
                    shadow: [Er]
                }],
                opacity: [{
                    opacity: [h]
                }],
                "mix-blend": [{
                    "mix-blend": [...V(), "plus-lighter", "plus-darker"]
                }],
                "bg-blend": [{
                    "bg-blend": V()
                }],
                filter: [{
                    filter: ["", "none"]
                }],
                blur: [{
                    blur: [n]
                }],
                brightness: [{
                    brightness: [o]
                }],
                contrast: [{
                    contrast: [l]
                }],
                "drop-shadow": [{
                    "drop-shadow": ["", "none", cn, W]
                }],
                grayscale: [{
                    grayscale: [c]
                }],
                "hue-rotate": [{
                    "hue-rotate": [d]
                }],
                invert: [{
                    invert: [p]
                }],
                saturate: [{
                    saturate: [x]
                }],
                sepia: [{
                    sepia: [I]
                }],
                "backdrop-filter": [{
                    "backdrop-filter": ["", "none"]
                }],
                "backdrop-blur": [{
                    "backdrop-blur": [n]
                }],
                "backdrop-brightness": [{
                    "backdrop-brightness": [o]
                }],
                "backdrop-contrast": [{
                    "backdrop-contrast": [l]
                }],
                "backdrop-grayscale": [{
                    "backdrop-grayscale": [c]
                }],
                "backdrop-hue-rotate": [{
                    "backdrop-hue-rotate": [d]
                }],
                "backdrop-invert": [{
                    "backdrop-invert": [p]
                }],
                "backdrop-opacity": [{
                    "backdrop-opacity": [h]
                }],
                "backdrop-saturate": [{
                    "backdrop-saturate": [x]
                }],
                "backdrop-sepia": [{
                    "backdrop-sepia": [I]
                }],
                "border-collapse": [{
                    border: ["collapse", "separate"]
                }],
                "border-spacing": [{
                    "border-spacing": [s]
                }],
                "border-spacing-x": [{
                    "border-spacing-x": [s]
                }],
                "border-spacing-y": [{
                    "border-spacing-y": [s]
                }],
                "table-layout": [{
                    table: ["auto", "fixed"]
                }],
                caption: [{
                    caption: ["top", "bottom"]
                }],
                transition: [{
                    transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", W]
                }],
                duration: [{
                    duration: H()
                }],
                ease: [{
                    ease: ["linear", "in", "out", "in-out", W]
                }],
                delay: [{
                    delay: H()
                }],
                animate: [{
                    animate: ["none", "spin", "ping", "pulse", "bounce", W]
                }],
                transform: [{
                    transform: ["", "gpu", "none"]
                }],
                scale: [{
                    scale: [S]
                }],
                "scale-x": [{
                    "scale-x": [S]
                }],
                "scale-y": [{
                    "scale-y": [S]
                }],
                rotate: [{
                    rotate: [Ir, W]
                }],
                "translate-x": [{
                    "translate-x": [A]
                }],
                "translate-y": [{
                    "translate-y": [A]
                }],
                "skew-x": [{
                    "skew-x": [E]
                }],
                "skew-y": [{
                    "skew-y": [E]
                }],
                "transform-origin": [{
                    origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", W]
                }],
                accent: [{
                    accent: ["auto", e]
                }],
                appearance: [{
                    appearance: ["none", "auto"]
                }],
                cursor: [{
                    cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", W]
                }],
                "caret-color": [{
                    caret: [e]
                }],
                "pointer-events": [{
                    "pointer-events": ["none", "auto"]
                }],
                resize: [{
                    resize: ["none", "y", "x", ""]
                }],
                "scroll-behavior": [{
                    scroll: ["auto", "smooth"]
                }],
                "scroll-m": [{
                    "scroll-m": L()
                }],
                "scroll-mx": [{
                    "scroll-mx": L()
                }],
                "scroll-my": [{
                    "scroll-my": L()
                }],
                "scroll-ms": [{
                    "scroll-ms": L()
                }],
                "scroll-me": [{
                    "scroll-me": L()
                }],
                "scroll-mt": [{
                    "scroll-mt": L()
                }],
                "scroll-mr": [{
                    "scroll-mr": L()
                }],
                "scroll-mb": [{
                    "scroll-mb": L()
                }],
                "scroll-ml": [{
                    "scroll-ml": L()
                }],
                "scroll-p": [{
                    "scroll-p": L()
                }],
                "scroll-px": [{
                    "scroll-px": L()
                }],
                "scroll-py": [{
                    "scroll-py": L()
                }],
                "scroll-ps": [{
                    "scroll-ps": L()
                }],
                "scroll-pe": [{
                    "scroll-pe": L()
                }],
                "scroll-pt": [{
                    "scroll-pt": L()
                }],
                "scroll-pr": [{
                    "scroll-pr": L()
                }],
                "scroll-pb": [{
                    "scroll-pb": L()
                }],
                "scroll-pl": [{
                    "scroll-pl": L()
                }],
                "snap-align": [{
                    snap: ["start", "end", "center", "align-none"]
                }],
                "snap-stop": [{
                    snap: ["normal", "always"]
                }],
                "snap-type": [{
                    snap: ["none", "x", "y", "both"]
                }],
                "snap-strictness": [{
                    snap: ["mandatory", "proximity"]
                }],
                touch: [{
                    touch: ["auto", "none", "manipulation"]
                }],
                "touch-x": [{
                    "touch-pan": ["x", "left", "right"]
                }],
                "touch-y": [{
                    "touch-pan": ["y", "up", "down"]
                }],
                "touch-pz": ["touch-pinch-zoom"],
                select: [{
                    select: ["none", "text", "all", "auto"]
                }],
                "will-change": [{
                    "will-change": ["auto", "scroll", "contents", "transform", W]
                }],
                fill: [{
                    fill: [e, "none"]
                }],
                "stroke-w": [{
                    stroke: [Ft, ln, Wi]
                }],
                stroke: [{
                    stroke: [e, "none"]
                }],
                sr: ["sr-only", "not-sr-only"],
                "forced-color-adjust": [{
                    "forced-color-adjust": ["auto", "none"]
                }]
            },
            conflictingClassGroups: {
                overflow: ["overflow-x", "overflow-y"],
                overscroll: ["overscroll-x", "overscroll-y"],
                inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
                "inset-x": ["right", "left"],
                "inset-y": ["top", "bottom"],
                flex: ["basis", "grow", "shrink"],
                gap: ["gap-x", "gap-y"],
                p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
                px: ["pr", "pl"],
                py: ["pt", "pb"],
                m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
                mx: ["mr", "ml"],
                my: ["mt", "mb"],
                size: ["w", "h"],
                "font-size": ["leading"],
                "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
                "fvn-ordinal": ["fvn-normal"],
                "fvn-slashed-zero": ["fvn-normal"],
                "fvn-figure": ["fvn-normal"],
                "fvn-spacing": ["fvn-normal"],
                "fvn-fraction": ["fvn-normal"],
                "line-clamp": ["display", "overflow"],
                rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
                "rounded-s": ["rounded-ss", "rounded-es"],
                "rounded-e": ["rounded-se", "rounded-ee"],
                "rounded-t": ["rounded-tl", "rounded-tr"],
                "rounded-r": ["rounded-tr", "rounded-br"],
                "rounded-b": ["rounded-br", "rounded-bl"],
                "rounded-l": ["rounded-tl", "rounded-bl"],
                "border-spacing": ["border-spacing-x", "border-spacing-y"],
                "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
                "border-w-x": ["border-w-r", "border-w-l"],
                "border-w-y": ["border-w-t", "border-w-b"],
                "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
                "border-color-x": ["border-color-r", "border-color-l"],
                "border-color-y": ["border-color-t", "border-color-b"],
                "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
                "scroll-mx": ["scroll-mr", "scroll-ml"],
                "scroll-my": ["scroll-mt", "scroll-mb"],
                "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
                "scroll-px": ["scroll-pr", "scroll-pl"],
                "scroll-py": ["scroll-pt", "scroll-pb"],
                touch: ["touch-x", "touch-y", "touch-pz"],
                "touch-x": ["touch"],
                "touch-y": ["touch"],
                "touch-pz": ["touch"]
            },
            conflictingClassGroupModifiers: {
                "font-size": ["leading"]
            }
        }
    },
    $0 = S0(z0);

function Be(...e) {
    return $0(hh(e))
}
const U0 = Zg,
    Sh = w.forwardRef(({
        className: e,
        ...t
    }, n) => g.jsx(lh, {
        "data-lov-id": "src/components/ui/toast.tsx:14:2",
        "data-lov-name": "ToastPrimitives.Viewport",
        "data-component-path": "src/components/ui/toast.tsx",
        "data-component-line": "14",
        "data-component-file": "toast.tsx",
        "data-component-name": "ToastPrimitives.Viewport",
        "data-component-content": "%7B%7D",
        ref: n,
        className: Be("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", e),
        ...t
    }));
Sh.displayName = lh.displayName;
const V0 = nd("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
        variants: {
            variant: {
                default: "border bg-background text-foreground",
                destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
            }
        },
        defaultVariants: {
            variant: "default"
        }
    }),
    Ih = w.forwardRef(({
        className: e,
        variant: t,
        ...n
    }, o) => g.jsx(ch, {
        "data-lov-id": "src/components/ui/toast.tsx:44:9",
        "data-lov-name": "ToastPrimitives.Root",
        "data-component-path": "src/components/ui/toast.tsx",
        "data-component-line": "44",
        "data-component-file": "toast.tsx",
        "data-component-name": "ToastPrimitives.Root",
        "data-component-content": "%7B%7D",
        ref: o,
        className: Be(V0({
            variant: t
        }), e),
        ...n
    }));
Ih.displayName = ch.displayName;
const H0 = w.forwardRef(({
    className: e,
    ...t
}, n) => g.jsx(ph, {
    "data-lov-id": "src/components/ui/toast.tsx:52:2",
    "data-lov-name": "ToastPrimitives.Action",
    "data-component-path": "src/components/ui/toast.tsx",
    "data-component-line": "52",
    "data-component-file": "toast.tsx",
    "data-component-name": "ToastPrimitives.Action",
    "data-component-content": "%7B%7D",
    ref: n,
    className: Be("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50", e),
    ...t
}));
H0.displayName = ph.displayName;
const Eh = w.forwardRef(({
    className: e,
    ...t
}, n) => g.jsx(fh, {
    "data-lov-id": "src/components/ui/toast.tsx:67:2",
    "data-lov-name": "ToastPrimitives.Close",
    "data-component-path": "src/components/ui/toast.tsx",
    "data-component-line": "67",
    "data-component-file": "toast.tsx",
    "data-component-name": "ToastPrimitives.Close",
    "data-component-content": "%7B%7D",
    ref: n,
    className: Be("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-none focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", e),
    "toast-close": "",
    ...t,
    children: g.jsx(c0, {
        "data-lov-id": "src/components/ui/toast.tsx:76:4",
        "data-lov-name": "X",
        "data-component-path": "src/components/ui/toast.tsx",
        "data-component-line": "76",
        "data-component-file": "toast.tsx",
        "data-component-name": "X",
        "data-component-content": "%7B%22className%22%3A%22h-4%20w-4%22%7D",
        className: "h-4 w-4"
    })
}));
Eh.displayName = fh.displayName;
const Nh = w.forwardRef(({
    className: e,
    ...t
}, n) => g.jsx(dh, {
    "data-lov-id": "src/components/ui/toast.tsx:85:2",
    "data-lov-name": "ToastPrimitives.Title",
    "data-component-path": "src/components/ui/toast.tsx",
    "data-component-line": "85",
    "data-component-file": "toast.tsx",
    "data-component-name": "ToastPrimitives.Title",
    "data-component-content": "%7B%7D",
    ref: n,
    className: Be("text-sm font-semibold", e),
    ...t
}));
Nh.displayName = dh.displayName;
const kh = w.forwardRef(({
    className: e,
    ...t
}, n) => g.jsx(uh, {
    "data-lov-id": "src/components/ui/toast.tsx:93:2",
    "data-lov-name": "ToastPrimitives.Description",
    "data-component-path": "src/components/ui/toast.tsx",
    "data-component-line": "93",
    "data-component-file": "toast.tsx",
    "data-component-name": "ToastPrimitives.Description",
    "data-component-content": "%7B%7D",
    ref: n,
    className: Be("text-sm opacity-90", e),
    ...t
}));
kh.displayName = uh.displayName;

function W0() {
    const {
        toasts: e
    } = ag();
    return g.jsxs(U0, {
        "data-lov-id": "src/components/ui/toaster.tsx:8:4",
        "data-lov-name": "ToastProvider",
        "data-component-path": "src/components/ui/toaster.tsx",
        "data-component-line": "8",
        "data-component-file": "toaster.tsx",
        "data-component-name": "ToastProvider",
        "data-component-content": "%7B%7D",
        children: [e.map(function({
            id: t,
            title: n,
            description: o,
            action: r,
            ...a
        }) {
            return g.jsxs(Ih, {
                "data-lov-id": "src/components/ui/toaster.tsx:11:10",
                "data-lov-name": "Toast",
                "data-component-path": "src/components/ui/toaster.tsx",
                "data-component-line": "11",
                "data-component-file": "toaster.tsx",
                "data-component-name": "Toast",
                "data-component-content": "%7B%7D",
                ...a,
                children: [g.jsxs("div", {
                    "data-lov-id": "src/components/ui/toaster.tsx:12:12",
                    "data-lov-name": "div",
                    "data-component-path": "src/components/ui/toaster.tsx",
                    "data-component-line": "12",
                    "data-component-file": "toaster.tsx",
                    "data-component-name": "div",
                    "data-component-content": "%7B%22className%22%3A%22grid%20gap-1%22%7D",
                    className: "grid gap-1",
                    children: [n && g.jsx(Nh, {
                        "data-lov-id": "src/components/ui/toaster.tsx:13:24",
                        "data-lov-name": "ToastTitle",
                        "data-component-path": "src/components/ui/toaster.tsx",
                        "data-component-line": "13",
                        "data-component-file": "toaster.tsx",
                        "data-component-name": "ToastTitle",
                        "data-component-content": "%7B%7D",
                        children: n
                    }), o && g.jsx(kh, {
                        "data-lov-id": "src/components/ui/toaster.tsx:14:30",
                        "data-lov-name": "ToastDescription",
                        "data-component-path": "src/components/ui/toaster.tsx",
                        "data-component-line": "14",
                        "data-component-file": "toaster.tsx",
                        "data-component-name": "ToastDescription",
                        "data-component-content": "%7B%7D",
                        children: o
                    })]
                }), r, g.jsx(Eh, {
                    "data-lov-id": "src/components/ui/toaster.tsx:17:12",
                    "data-lov-name": "ToastClose",
                    "data-component-path": "src/components/ui/toaster.tsx",
                    "data-component-line": "17",
                    "data-component-file": "toaster.tsx",
                    "data-component-name": "ToastClose",
                    "data-component-content": "%7B%7D"
                })]
            }, t)
        }), g.jsx(Sh, {
            "data-lov-id": "src/components/ui/toaster.tsx:21:6",
            "data-lov-name": "ToastViewport",
            "data-component-path": "src/components/ui/toaster.tsx",
            "data-component-line": "21",
            "data-component-file": "toaster.tsx",
            "data-component-name": "ToastViewport",
            "data-component-content": "%7B%7D"
        })]
    })
}
var Uu = ["light", "dark"],
    Q0 = "(prefers-color-scheme: dark)",
    K0 = w.createContext(void 0),
    Y0 = {
        setTheme: e => {},
        themes: []
    },
    G0 = () => {
        var e;
        return (e = w.useContext(K0)) != null ? e : Y0
    };
w.memo(({
    forcedTheme: e,
    storageKey: t,
    attribute: n,
    enableSystem: o,
    enableColorScheme: r,
    defaultTheme: a,
    value: s,
    attrs: i,
    nonce: l
}) => {
    let c = a === "system",
        d = n === "class" ? `var d=document.documentElement,c=d.classList;${`c.remove(${i.map(C=>`'${C}'`).join(",")})`};` : `var d=document.documentElement,n='${n}',s='setAttribute';`,
        p = r ? Uu.includes(a) && a ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${a}'` : "if(e==='light'||e==='dark')d.style.colorScheme=e" : "",
        m = (C, v = !1, y = !0) => {
            let h = s ? s[C] : C,
                f = v ? C + "|| ''" : `'${h}'`,
                x = "";
            return r && y && !v && Uu.includes(C) && (x += `d.style.colorScheme = '${C}';`), n === "class" ? v || h ? x += `c.add(${f})` : x += "null" : h && (x += `d[s](n,${f})`), x
        },
        u = e ? `!function(){${d}${m(e)}}()` : o ? `!function(){try{${d}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${c})){var t='${Q0}',m=window.matchMedia(t);if(m.media!==t||m.matches){${m("dark")}}else{${m("light")}}}else if(e){${s?`var x=${JSON.stringify(s)};`:""}${m(s?"x[e]":"e",!0)}}${c?"":"else{"+m(a,!1,!1)+"}"}${p}}catch(e){}}()` : `!function(){try{${d}var e=localStorage.getItem('${t}');if(e){${s?`var x=${JSON.stringify(s)};`:""}${m(s?"x[e]":"e",!0)}}else{${m(a,!1,!1)};}${p}}catch(t){}}();`;
    return w.createElement("script", {
        nonce: l,
        dangerouslySetInnerHTML: {
            __html: u
        }
    })
});
var X0 = e => {
        switch (e) {
            case "success":
                return J0;
            case "info":
                return ty;
            case "warning":
                return ey;
            case "error":
                return ny;
            default:
                return null
        }
    },
    q0 = Array(12).fill(0),
    Z0 = ({
        visible: e,
        className: t
    }) => D.createElement("div", {
        className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
        "data-visible": e
    }, D.createElement("div", {
        className: "sonner-spinner"
    }, q0.map((n, o) => D.createElement("div", {
        className: "sonner-loading-bar",
        key: `spinner-bar-${o}`
    })))),
    J0 = D.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, D.createElement("path", {
        fillRule: "evenodd",
        d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
        clipRule: "evenodd"
    })),
    ey = D.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, D.createElement("path", {
        fillRule: "evenodd",
        d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
        clipRule: "evenodd"
    })),
    ty = D.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, D.createElement("path", {
        fillRule: "evenodd",
        d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
        clipRule: "evenodd"
    })),
    ny = D.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, D.createElement("path", {
        fillRule: "evenodd",
        d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
        clipRule: "evenodd"
    })),
    oy = D.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "12",
        height: "12",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
    }, D.createElement("line", {
        x1: "18",
        y1: "6",
        x2: "6",
        y2: "18"
    }), D.createElement("line", {
        x1: "6",
        y1: "6",
        x2: "18",
        y2: "18"
    })),
    ry = () => {
        let [e, t] = D.useState(document.hidden);
        return D.useEffect(() => {
            let n = () => {
                t(document.hidden)
            };
            return document.addEventListener("visibilitychange", n), () => window.removeEventListener("visibilitychange", n)
        }, []), e
    },
    Ql = 1,
    ay = class {
        constructor() {
            this.subscribe = e => (this.subscribers.push(e), () => {
                let t = this.subscribers.indexOf(e);
                this.subscribers.splice(t, 1)
            }), this.publish = e => {
                this.subscribers.forEach(t => t(e))
            }, this.addToast = e => {
                this.publish(e), this.toasts = [...this.toasts, e]
            }, this.create = e => {
                var t;
                let {
                    message: n,
                    ...o
                } = e, r = typeof(e == null ? void 0 : e.id) == "number" || ((t = e.id) == null ? void 0 : t.length) > 0 ? e.id : Ql++, a = this.toasts.find(i => i.id === r), s = e.dismissible === void 0 ? !0 : e.dismissible;
                return this.dismissedToasts.has(r) && this.dismissedToasts.delete(r), a ? this.toasts = this.toasts.map(i => i.id === r ? (this.publish({ ...i,
                    ...e,
                    id: r,
                    title: n
                }), { ...i,
                    ...e,
                    id: r,
                    dismissible: s,
                    title: n
                }) : i) : this.addToast({
                    title: n,
                    ...o,
                    dismissible: s,
                    id: r
                }), r
            }, this.dismiss = e => (this.dismissedToasts.add(e), e || this.toasts.forEach(t => {
                this.subscribers.forEach(n => n({
                    id: t.id,
                    dismiss: !0
                }))
            }), this.subscribers.forEach(t => t({
                id: e,
                dismiss: !0
            })), e), this.message = (e, t) => this.create({ ...t,
                message: e
            }), this.error = (e, t) => this.create({ ...t,
                message: e,
                type: "error"
            }), this.success = (e, t) => this.create({ ...t,
                type: "success",
                message: e
            }), this.info = (e, t) => this.create({ ...t,
                type: "info",
                message: e
            }), this.warning = (e, t) => this.create({ ...t,
                type: "warning",
                message: e
            }), this.loading = (e, t) => this.create({ ...t,
                type: "loading",
                message: e
            }), this.promise = (e, t) => {
                if (!t) return;
                let n;
                t.loading !== void 0 && (n = this.create({ ...t,
                    promise: e,
                    type: "loading",
                    message: t.loading,
                    description: typeof t.description != "function" ? t.description : void 0
                }));
                let o = e instanceof Promise ? e : e(),
                    r = n !== void 0,
                    a, s = o.then(async l => {
                        if (a = ["resolve", l], D.isValidElement(l)) r = !1, this.create({
                            id: n,
                            type: "default",
                            message: l
                        });
                        else if (iy(l) && !l.ok) {
                            r = !1;
                            let c = typeof t.error == "function" ? await t.error(`HTTP error! status: ${l.status}`) : t.error,
                                d = typeof t.description == "function" ? await t.description(`HTTP error! status: ${l.status}`) : t.description;
                            this.create({
                                id: n,
                                type: "error",
                                message: c,
                                description: d
                            })
                        } else if (t.success !== void 0) {
                            r = !1;
                            let c = typeof t.success == "function" ? await t.success(l) : t.success,
                                d = typeof t.description == "function" ? await t.description(l) : t.description;
                            this.create({
                                id: n,
                                type: "success",
                                message: c,
                                description: d
                            })
                        }
                    }).catch(async l => {
                        if (a = ["reject", l], t.error !== void 0) {
                            r = !1;
                            let c = typeof t.error == "function" ? await t.error(l) : t.error,
                                d = typeof t.description == "function" ? await t.description(l) : t.description;
                            this.create({
                                id: n,
                                type: "error",
                                message: c,
                                description: d
                            })
                        }
                    }).finally(() => {
                        var l;
                        r && (this.dismiss(n), n = void 0), (l = t.finally) == null || l.call(t)
                    }),
                    i = () => new Promise((l, c) => s.then(() => a[0] === "reject" ? c(a[1]) : l(a[1])).catch(c));
                return typeof n != "string" && typeof n != "number" ? {
                    unwrap: i
                } : Object.assign(n, {
                    unwrap: i
                })
            }, this.custom = (e, t) => {
                let n = (t == null ? void 0 : t.id) || Ql++;
                return this.create({
                    jsx: e(n),
                    id: n,
                    ...t
                }), n
            }, this.getActiveToasts = () => this.toasts.filter(e => !this.dismissedToasts.has(e.id)), this.subscribers = [], this.toasts = [], this.dismissedToasts = new Set
        }
    },
    Fe = new ay,
    sy = (e, t) => {
        let n = (t == null ? void 0 : t.id) || Ql++;
        return Fe.addToast({
            title: e,
            ...t,
            id: n
        }), n
    },
    iy = e => e && typeof e == "object" && "ok" in e && typeof e.ok == "boolean" && "status" in e && typeof e.status == "number",
    ly = sy,
    cy = () => Fe.toasts,
    dy = () => Fe.getActiveToasts();
Object.assign(ly, {
    success: Fe.success,
    info: Fe.info,
    warning: Fe.warning,
    error: Fe.error,
    custom: Fe.custom,
    message: Fe.message,
    promise: Fe.promise,
    dismiss: Fe.dismiss,
    loading: Fe.loading
}, {
    getHistory: cy,
    getToasts: dy
});

function uy(e, {
    insertAt: t
} = {}) {
    if (typeof document > "u") return;
    let n = document.head || document.getElementsByTagName("head")[0],
        o = document.createElement("style");
    o.type = "text/css", t === "top" && n.firstChild ? n.insertBefore(o, n.firstChild) : n.appendChild(o), o.styleSheet ? o.styleSheet.cssText = e : o.appendChild(document.createTextNode(e))
}
uy(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);

function Fa(e) {
    return e.label !== void 0
}
var py = 3,
    fy = "32px",
    my = "16px",
    Vu = 4e3,
    hy = 356,
    xy = 14,
    vy = 20,
    gy = 200;

function ft(...e) {
    return e.filter(Boolean).join(" ")
}

function yy(e) {
    let [t, n] = e.split("-"), o = [];
    return t && o.push(t), n && o.push(n), o
}
var wy = e => {
    var t, n, o, r, a, s, i, l, c, d, p;
    let {
        invert: m,
        toast: u,
        unstyled: C,
        interacting: v,
        setHeights: y,
        visibleToasts: h,
        heights: f,
        index: x,
        toasts: S,
        expanded: I,
        removeToast: E,
        defaultRichColors: N,
        closeButton: A,
        style: j,
        cancelButtonStyle: R,
        actionButtonStyle: F,
        className: L = "",
        descriptionClassName: Q = "",
        duration: O,
        position: G,
        gap: z,
        loadingIcon: V,
        expandByDefault: b,
        classNames: P,
        icons: _,
        closeButtonAriaLabel: H = "Close toast",
        pauseWhenPageIsHidden: B
    } = e, [K, X] = D.useState(null), [me, Ee] = D.useState(null), [J, xo] = D.useState(!1), [en, $n] = D.useState(!1), [tn, vo] = D.useState(!1), [nn, xa] = D.useState(!1), [ui, va] = D.useState(!1), [pi, fr] = D.useState(0), [go, xd] = D.useState(0), mr = D.useRef(u.duration || O || Vu), vd = D.useRef(null), Un = D.useRef(null), y2 = x === 0, w2 = x + 1 <= h, tt = u.type, yo = u.dismissible !== !1, C2 = u.className || "", S2 = u.descriptionClassName || "", ga = D.useMemo(() => f.findIndex($ => $.toastId === u.id) || 0, [f, u.id]), I2 = D.useMemo(() => {
        var $;
        return ($ = u.closeButton) != null ? $ : A
    }, [u.closeButton, A]), gd = D.useMemo(() => u.duration || O || Vu, [u.duration, O]), fi = D.useRef(0), wo = D.useRef(0), yd = D.useRef(0), Co = D.useRef(null), [E2, N2] = G.split("-"), wd = D.useMemo(() => f.reduce(($, te, se) => se >= ga ? $ : $ + te.height, 0), [f, ga]), Cd = ry(), k2 = u.invert || m, mi = tt === "loading";
    wo.current = D.useMemo(() => ga * z + wd, [ga, wd]), D.useEffect(() => {
        mr.current = gd
    }, [gd]), D.useEffect(() => {
        xo(!0)
    }, []), D.useEffect(() => {
        let $ = Un.current;
        if ($) {
            let te = $.getBoundingClientRect().height;
            return xd(te), y(se => [{
                toastId: u.id,
                height: te,
                position: u.position
            }, ...se]), () => y(se => se.filter(ct => ct.toastId !== u.id))
        }
    }, [y, u.id]), D.useLayoutEffect(() => {
        if (!J) return;
        let $ = Un.current,
            te = $.style.height;
        $.style.height = "auto";
        let se = $.getBoundingClientRect().height;
        $.style.height = te, xd(se), y(ct => ct.find(dt => dt.toastId === u.id) ? ct.map(dt => dt.toastId === u.id ? { ...dt,
            height: se
        } : dt) : [{
            toastId: u.id,
            height: se,
            position: u.position
        }, ...ct])
    }, [J, u.title, u.description, y, u.id]);
    let on = D.useCallback(() => {
        $n(!0), fr(wo.current), y($ => $.filter(te => te.toastId !== u.id)), setTimeout(() => {
            E(u)
        }, gy)
    }, [u, E, y, wo]);
    D.useEffect(() => {
        if (u.promise && tt === "loading" || u.duration === 1 / 0 || u.type === "loading") return;
        let $;
        return I || v || B && Cd ? (() => {
            if (yd.current < fi.current) {
                let te = new Date().getTime() - fi.current;
                mr.current = mr.current - te
            }
            yd.current = new Date().getTime()
        })() : mr.current !== 1 / 0 && (fi.current = new Date().getTime(), $ = setTimeout(() => {
            var te;
            (te = u.onAutoClose) == null || te.call(u, u), on()
        }, mr.current)), () => clearTimeout($)
    }, [I, v, u, tt, B, Cd, on]), D.useEffect(() => {
        u.delete && on()
    }, [on, u.delete]);

    function b2() {
        var $, te, se;
        return _ != null && _.loading ? D.createElement("div", {
            className: ft(P == null ? void 0 : P.loader, ($ = u == null ? void 0 : u.classNames) == null ? void 0 : $.loader, "sonner-loader"),
            "data-visible": tt === "loading"
        }, _.loading) : V ? D.createElement("div", {
            className: ft(P == null ? void 0 : P.loader, (te = u == null ? void 0 : u.classNames) == null ? void 0 : te.loader, "sonner-loader"),
            "data-visible": tt === "loading"
        }, V) : D.createElement(Z0, {
            className: ft(P == null ? void 0 : P.loader, (se = u == null ? void 0 : u.classNames) == null ? void 0 : se.loader),
            visible: tt === "loading"
        })
    }
    return D.createElement("li", {
        tabIndex: 0,
        ref: Un,
        className: ft(L, C2, P == null ? void 0 : P.toast, (t = u == null ? void 0 : u.classNames) == null ? void 0 : t.toast, P == null ? void 0 : P.default, P == null ? void 0 : P[tt], (n = u == null ? void 0 : u.classNames) == null ? void 0 : n[tt]),
        "data-sonner-toast": "",
        "data-rich-colors": (o = u.richColors) != null ? o : N,
        "data-styled": !(u.jsx || u.unstyled || C),
        "data-mounted": J,
        "data-promise": !!u.promise,
        "data-swiped": ui,
        "data-removed": en,
        "data-visible": w2,
        "data-y-position": E2,
        "data-x-position": N2,
        "data-index": x,
        "data-front": y2,
        "data-swiping": tn,
        "data-dismissible": yo,
        "data-type": tt,
        "data-invert": k2,
        "data-swipe-out": nn,
        "data-swipe-direction": me,
        "data-expanded": !!(I || b && J),
        style: {
            "--index": x,
            "--toasts-before": x,
            "--z-index": S.length - x,
            "--offset": `${en?pi:wo.current}px`,
            "--initial-height": b ? "auto" : `${go}px`,
            ...j,
            ...u.style
        },
        onDragEnd: () => {
            vo(!1), X(null), Co.current = null
        },
        onPointerDown: $ => {
            mi || !yo || (vd.current = new Date, fr(wo.current), $.target.setPointerCapture($.pointerId), $.target.tagName !== "BUTTON" && (vo(!0), Co.current = {
                x: $.clientX,
                y: $.clientY
            }))
        },
        onPointerUp: () => {
            var $, te, se, ct;
            if (nn || !yo) return;
            Co.current = null;
            let dt = Number((($ = Un.current) == null ? void 0 : $.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0),
                rn = Number(((te = Un.current) == null ? void 0 : te.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0),
                Vn = new Date().getTime() - ((se = vd.current) == null ? void 0 : se.getTime()),
                ut = K === "x" ? dt : rn,
                an = Math.abs(ut) / Vn;
            if (Math.abs(ut) >= vy || an > .11) {
                fr(wo.current), (ct = u.onDismiss) == null || ct.call(u, u), Ee(K === "x" ? dt > 0 ? "right" : "left" : rn > 0 ? "down" : "up"), on(), xa(!0), va(!1);
                return
            }
            vo(!1), X(null)
        },
        onPointerMove: $ => {
            var te, se, ct, dt;
            if (!Co.current || !yo || ((te = window.getSelection()) == null ? void 0 : te.toString().length) > 0) return;
            let rn = $.clientY - Co.current.y,
                Vn = $.clientX - Co.current.x,
                ut = (se = e.swipeDirections) != null ? se : yy(G);
            !K && (Math.abs(Vn) > 1 || Math.abs(rn) > 1) && X(Math.abs(Vn) > Math.abs(rn) ? "x" : "y");
            let an = {
                x: 0,
                y: 0
            };
            K === "y" ? (ut.includes("top") || ut.includes("bottom")) && (ut.includes("top") && rn < 0 || ut.includes("bottom") && rn > 0) && (an.y = rn) : K === "x" && (ut.includes("left") || ut.includes("right")) && (ut.includes("left") && Vn < 0 || ut.includes("right") && Vn > 0) && (an.x = Vn), (Math.abs(an.x) > 0 || Math.abs(an.y) > 0) && va(!0), (ct = Un.current) == null || ct.style.setProperty("--swipe-amount-x", `${an.x}px`), (dt = Un.current) == null || dt.style.setProperty("--swipe-amount-y", `${an.y}px`)
        }
    }, I2 && !u.jsx ? D.createElement("button", {
        "aria-label": H,
        "data-disabled": mi,
        "data-close-button": !0,
        onClick: mi || !yo ? () => {} : () => {
            var $;
            on(), ($ = u.onDismiss) == null || $.call(u, u)
        },
        className: ft(P == null ? void 0 : P.closeButton, (r = u == null ? void 0 : u.classNames) == null ? void 0 : r.closeButton)
    }, (a = _ == null ? void 0 : _.close) != null ? a : oy) : null, u.jsx || w.isValidElement(u.title) ? u.jsx ? u.jsx : typeof u.title == "function" ? u.title() : u.title : D.createElement(D.Fragment, null, tt || u.icon || u.promise ? D.createElement("div", {
        "data-icon": "",
        className: ft(P == null ? void 0 : P.icon, (s = u == null ? void 0 : u.classNames) == null ? void 0 : s.icon)
    }, u.promise || u.type === "loading" && !u.icon ? u.icon || b2() : null, u.type !== "loading" ? u.icon || (_ == null ? void 0 : _[tt]) || X0(tt) : null) : null, D.createElement("div", {
        "data-content": "",
        className: ft(P == null ? void 0 : P.content, (i = u == null ? void 0 : u.classNames) == null ? void 0 : i.content)
    }, D.createElement("div", {
        "data-title": "",
        className: ft(P == null ? void 0 : P.title, (l = u == null ? void 0 : u.classNames) == null ? void 0 : l.title)
    }, typeof u.title == "function" ? u.title() : u.title), u.description ? D.createElement("div", {
        "data-description": "",
        className: ft(Q, S2, P == null ? void 0 : P.description, (c = u == null ? void 0 : u.classNames) == null ? void 0 : c.description)
    }, typeof u.description == "function" ? u.description() : u.description) : null), w.isValidElement(u.cancel) ? u.cancel : u.cancel && Fa(u.cancel) ? D.createElement("button", {
        "data-button": !0,
        "data-cancel": !0,
        style: u.cancelButtonStyle || R,
        onClick: $ => {
            var te, se;
            Fa(u.cancel) && yo && ((se = (te = u.cancel).onClick) == null || se.call(te, $), on())
        },
        className: ft(P == null ? void 0 : P.cancelButton, (d = u == null ? void 0 : u.classNames) == null ? void 0 : d.cancelButton)
    }, u.cancel.label) : null, w.isValidElement(u.action) ? u.action : u.action && Fa(u.action) ? D.createElement("button", {
        "data-button": !0,
        "data-action": !0,
        style: u.actionButtonStyle || F,
        onClick: $ => {
            var te, se;
            Fa(u.action) && ((se = (te = u.action).onClick) == null || se.call(te, $), !$.defaultPrevented && on())
        },
        className: ft(P == null ? void 0 : P.actionButton, (p = u == null ? void 0 : u.classNames) == null ? void 0 : p.actionButton)
    }, u.action.label) : null))
};

function Hu() {
    if (typeof window > "u" || typeof document > "u") return "ltr";
    let e = document.documentElement.getAttribute("dir");
    return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e
}

function Cy(e, t) {
    let n = {};
    return [e, t].forEach((o, r) => {
        let a = r === 1,
            s = a ? "--mobile-offset" : "--offset",
            i = a ? my : fy;

        function l(c) {
            ["top", "right", "bottom", "left"].forEach(d => {
                n[`${s}-${d}`] = typeof c == "number" ? `${c}px` : c
            })
        }
        typeof o == "number" || typeof o == "string" ? l(o) : typeof o == "object" ? ["top", "right", "bottom", "left"].forEach(c => {
            o[c] === void 0 ? n[`${s}-${c}`] = i : n[`${s}-${c}`] = typeof o[c] == "number" ? `${o[c]}px` : o[c]
        }) : l(i)
    }), n
}
var Sy = w.forwardRef(function(e, t) {
    let {
        invert: n,
        position: o = "bottom-right",
        hotkey: r = ["altKey", "KeyT"],
        expand: a,
        closeButton: s,
        className: i,
        offset: l,
        mobileOffset: c,
        theme: d = "light",
        richColors: p,
        duration: m,
        style: u,
        visibleToasts: C = py,
        toastOptions: v,
        dir: y = Hu(),
        gap: h = xy,
        loadingIcon: f,
        icons: x,
        containerAriaLabel: S = "Notifications",
        pauseWhenPageIsHidden: I
    } = e, [E, N] = D.useState([]), A = D.useMemo(() => Array.from(new Set([o].concat(E.filter(B => B.position).map(B => B.position)))), [E, o]), [j, R] = D.useState([]), [F, L] = D.useState(!1), [Q, O] = D.useState(!1), [G, z] = D.useState(d !== "system" ? d : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), V = D.useRef(null), b = r.join("+").replace(/Key/g, "").replace(/Digit/g, ""), P = D.useRef(null), _ = D.useRef(!1), H = D.useCallback(B => {
        N(K => {
            var X;
            return (X = K.find(me => me.id === B.id)) != null && X.delete || Fe.dismiss(B.id), K.filter(({
                id: me
            }) => me !== B.id)
        })
    }, []);
    return D.useEffect(() => Fe.subscribe(B => {
        if (B.dismiss) {
            N(K => K.map(X => X.id === B.id ? { ...X,
                delete: !0
            } : X));
            return
        }
        setTimeout(() => {
            zm.flushSync(() => {
                N(K => {
                    let X = K.findIndex(me => me.id === B.id);
                    return X !== -1 ? [...K.slice(0, X), { ...K[X],
                        ...B
                    }, ...K.slice(X + 1)] : [B, ...K]
                })
            })
        })
    }), []), D.useEffect(() => {
        if (d !== "system") {
            z(d);
            return
        }
        if (d === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? z("dark") : z("light")), typeof window > "u") return;
        let B = window.matchMedia("(prefers-color-scheme: dark)");
        try {
            B.addEventListener("change", ({
                matches: K
            }) => {
                z(K ? "dark" : "light")
            })
        } catch {
            B.addListener(({
                matches: X
            }) => {
                try {
                    z(X ? "dark" : "light")
                } catch (me) {
                    console.error(me)
                }
            })
        }
    }, [d]), D.useEffect(() => {
        E.length <= 1 && L(!1)
    }, [E]), D.useEffect(() => {
        let B = K => {
            var X, me;
            r.every(Ee => K[Ee] || K.code === Ee) && (L(!0), (X = V.current) == null || X.focus()), K.code === "Escape" && (document.activeElement === V.current || (me = V.current) != null && me.contains(document.activeElement)) && L(!1)
        };
        return document.addEventListener("keydown", B), () => document.removeEventListener("keydown", B)
    }, [r]), D.useEffect(() => {
        if (V.current) return () => {
            P.current && (P.current.focus({
                preventScroll: !0
            }), P.current = null, _.current = !1)
        }
    }, [V.current]), D.createElement("section", {
        ref: t,
        "aria-label": `${S} ${b}`,
        tabIndex: -1,
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-atomic": "false",
        suppressHydrationWarning: !0
    }, A.map((B, K) => {
        var X;
        let [me, Ee] = B.split("-");
        return E.length ? D.createElement("ol", {
            key: B,
            dir: y === "auto" ? Hu() : y,
            tabIndex: -1,
            ref: V,
            className: i,
            "data-sonner-toaster": !0,
            "data-theme": G,
            "data-y-position": me,
            "data-lifted": F && E.length > 1 && !a,
            "data-x-position": Ee,
            style: {
                "--front-toast-height": `${((X=j[0])==null?void 0:X.height)||0}px`,
                "--width": `${hy}px`,
                "--gap": `${h}px`,
                ...u,
                ...Cy(l, c)
            },
            onBlur: J => {
                _.current && !J.currentTarget.contains(J.relatedTarget) && (_.current = !1, P.current && (P.current.focus({
                    preventScroll: !0
                }), P.current = null))
            },
            onFocus: J => {
                J.target instanceof HTMLElement && J.target.dataset.dismissible === "false" || _.current || (_.current = !0, P.current = J.relatedTarget)
            },
            onMouseEnter: () => L(!0),
            onMouseMove: () => L(!0),
            onMouseLeave: () => {
                Q || L(!1)
            },
            onDragEnd: () => L(!1),
            onPointerDown: J => {
                J.target instanceof HTMLElement && J.target.dataset.dismissible === "false" || O(!0)
            },
            onPointerUp: () => O(!1)
        }, E.filter(J => !J.position && K === 0 || J.position === B).map((J, xo) => {
            var en, $n;
            return D.createElement(wy, {
                key: J.id,
                icons: x,
                index: xo,
                toast: J,
                defaultRichColors: p,
                duration: (en = v == null ? void 0 : v.duration) != null ? en : m,
                className: v == null ? void 0 : v.className,
                descriptionClassName: v == null ? void 0 : v.descriptionClassName,
                invert: n,
                visibleToasts: C,
                closeButton: ($n = v == null ? void 0 : v.closeButton) != null ? $n : s,
                interacting: Q,
                position: B,
                style: v == null ? void 0 : v.style,
                unstyled: v == null ? void 0 : v.unstyled,
                classNames: v == null ? void 0 : v.classNames,
                cancelButtonStyle: v == null ? void 0 : v.cancelButtonStyle,
                actionButtonStyle: v == null ? void 0 : v.actionButtonStyle,
                removeToast: H,
                toasts: E.filter(tn => tn.position == J.position),
                heights: j.filter(tn => tn.position == J.position),
                setHeights: R,
                expandByDefault: a,
                gap: h,
                loadingIcon: f,
                expanded: F,
                pauseWhenPageIsHidden: I,
                swipeDirections: e.swipeDirections
            })
        })) : null
    }))
});
const Iy = ({ ...e
    }) => {
        const {
            theme: t = "system"
        } = G0();
        return g.jsx(Sy, {
            "data-lov-id": "src/components/ui/sonner.tsx:10:4",
            "data-lov-name": "Sonner",
            "data-component-path": "src/components/ui/sonner.tsx",
            "data-component-line": "10",
            "data-component-file": "sonner.tsx",
            "data-component-name": "Sonner",
            "data-component-content": "%7B%22className%22%3A%22toaster%20group%22%7D",
            theme: t,
            className: "toaster group",
            toastOptions: {
                classNames: {
                    toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
                    description: "group-[.toast]:text-muted-foreground",
                    actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
                    cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
                }
            },
            ...e
        })
    },
    Ey = ["top", "right", "bottom", "left"],
    Mn = Math.min,
    Ye = Math.max,
    As = Math.round,
    za = Math.floor,
    _t = e => ({
        x: e,
        y: e
    }),
    Ny = {
        left: "right",
        right: "left",
        bottom: "top",
        top: "bottom"
    },
    ky = {
        start: "end",
        end: "start"
    };

function Kl(e, t, n) {
    return Ye(e, Mn(t, n))
}

function qt(e, t) {
    return typeof e == "function" ? e(t) : e
}

function Zt(e) {
    return e.split("-")[0]
}

function ur(e) {
    return e.split("-")[1]
}

function rd(e) {
    return e === "x" ? "y" : "x"
}

function ad(e) {
    return e === "y" ? "height" : "width"
}
const by = new Set(["top", "bottom"]);

function Rt(e) {
    return by.has(Zt(e)) ? "y" : "x"
}

function sd(e) {
    return rd(Rt(e))
}

function Py(e, t, n) {
    n === void 0 && (n = !1);
    const o = ur(e),
        r = sd(e),
        a = ad(r);
    let s = r === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
    return t.reference[a] > t.floating[a] && (s = Ts(s)), [s, Ts(s)]
}

function Ay(e) {
    const t = Ts(e);
    return [Yl(e), t, Yl(t)]
}

function Yl(e) {
    return e.replace(/start|end/g, t => ky[t])
}
const Wu = ["left", "right"],
    Qu = ["right", "left"],
    Ty = ["top", "bottom"],
    Dy = ["bottom", "top"];

function Ry(e, t, n) {
    switch (e) {
        case "top":
        case "bottom":
            return n ? t ? Qu : Wu : t ? Wu : Qu;
        case "left":
        case "right":
            return t ? Ty : Dy;
        default:
            return []
    }
}

function jy(e, t, n, o) {
    const r = ur(e);
    let a = Ry(Zt(e), n === "start", o);
    return r && (a = a.map(s => s + "-" + r), t && (a = a.concat(a.map(Yl)))), a
}

function Ts(e) {
    return e.replace(/left|right|bottom|top/g, t => Ny[t])
}

function Oy(e) {
    return {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...e
    }
}

function bh(e) {
    return typeof e != "number" ? Oy(e) : {
        top: e,
        right: e,
        bottom: e,
        left: e
    }
}

function Ds(e) {
    const {
        x: t,
        y: n,
        width: o,
        height: r
    } = e;
    return {
        width: o,
        height: r,
        top: n,
        left: t,
        right: t + o,
        bottom: n + r,
        x: t,
        y: n
    }
}

function Ku(e, t, n) {
    let {
        reference: o,
        floating: r
    } = e;
    const a = Rt(t),
        s = sd(t),
        i = ad(s),
        l = Zt(t),
        c = a === "y",
        d = o.x + o.width / 2 - r.width / 2,
        p = o.y + o.height / 2 - r.height / 2,
        m = o[i] / 2 - r[i] / 2;
    let u;
    switch (l) {
        case "top":
            u = {
                x: d,
                y: o.y - r.height
            };
            break;
        case "bottom":
            u = {
                x: d,
                y: o.y + o.height
            };
            break;
        case "right":
            u = {
                x: o.x + o.width,
                y: p
            };
            break;
        case "left":
            u = {
                x: o.x - r.width,
                y: p
            };
            break;
        default:
            u = {
                x: o.x,
                y: o.y
            }
    }
    switch (ur(t)) {
        case "start":
            u[s] -= m * (n && c ? -1 : 1);
            break;
        case "end":
            u[s] += m * (n && c ? -1 : 1);
            break
    }
    return u
}
const _y = async (e, t, n) => {
    const {
        placement: o = "bottom",
        strategy: r = "absolute",
        middleware: a = [],
        platform: s
    } = n, i = a.filter(Boolean), l = await (s.isRTL == null ? void 0 : s.isRTL(t));
    let c = await s.getElementRects({
            reference: e,
            floating: t,
            strategy: r
        }),
        {
            x: d,
            y: p
        } = Ku(c, o, l),
        m = o,
        u = {},
        C = 0;
    for (let v = 0; v < i.length; v++) {
        const {
            name: y,
            fn: h
        } = i[v], {
            x: f,
            y: x,
            data: S,
            reset: I
        } = await h({
            x: d,
            y: p,
            initialPlacement: o,
            placement: m,
            strategy: r,
            middlewareData: u,
            rects: c,
            platform: s,
            elements: {
                reference: e,
                floating: t
            }
        });
        d = f ? ? d, p = x ? ? p, u = { ...u,
            [y]: { ...u[y],
                ...S
            }
        }, I && C <= 50 && (C++, typeof I == "object" && (I.placement && (m = I.placement), I.rects && (c = I.rects === !0 ? await s.getElementRects({
            reference: e,
            floating: t,
            strategy: r
        }) : I.rects), {
            x: d,
            y: p
        } = Ku(c, m, l)), v = -1)
    }
    return {
        x: d,
        y: p,
        placement: m,
        strategy: r,
        middlewareData: u
    }
};
async function na(e, t) {
    var n;
    t === void 0 && (t = {});
    const {
        x: o,
        y: r,
        platform: a,
        rects: s,
        elements: i,
        strategy: l
    } = e, {
        boundary: c = "clippingAncestors",
        rootBoundary: d = "viewport",
        elementContext: p = "floating",
        altBoundary: m = !1,
        padding: u = 0
    } = qt(t, e), C = bh(u), y = i[m ? p === "floating" ? "reference" : "floating" : p], h = Ds(await a.getClippingRect({
        element: (n = await (a.isElement == null ? void 0 : a.isElement(y))) == null || n ? y : y.contextElement || await (a.getDocumentElement == null ? void 0 : a.getDocumentElement(i.floating)),
        boundary: c,
        rootBoundary: d,
        strategy: l
    })), f = p === "floating" ? {
        x: o,
        y: r,
        width: s.floating.width,
        height: s.floating.height
    } : s.reference, x = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(i.floating)), S = await (a.isElement == null ? void 0 : a.isElement(x)) ? await (a.getScale == null ? void 0 : a.getScale(x)) || {
        x: 1,
        y: 1
    } : {
        x: 1,
        y: 1
    }, I = Ds(a.convertOffsetParentRelativeRectToViewportRelativeRect ? await a.convertOffsetParentRelativeRectToViewportRelativeRect({
        elements: i,
        rect: f,
        offsetParent: x,
        strategy: l
    }) : f);
    return {
        top: (h.top - I.top + C.top) / S.y,
        bottom: (I.bottom - h.bottom + C.bottom) / S.y,
        left: (h.left - I.left + C.left) / S.x,
        right: (I.right - h.right + C.right) / S.x
    }
}
const My = e => ({
        name: "arrow",
        options: e,
        async fn(t) {
            const {
                x: n,
                y: o,
                placement: r,
                rects: a,
                platform: s,
                elements: i,
                middlewareData: l
            } = t, {
                element: c,
                padding: d = 0
            } = qt(e, t) || {};
            if (c == null) return {};
            const p = bh(d),
                m = {
                    x: n,
                    y: o
                },
                u = sd(r),
                C = ad(u),
                v = await s.getDimensions(c),
                y = u === "y",
                h = y ? "top" : "left",
                f = y ? "bottom" : "right",
                x = y ? "clientHeight" : "clientWidth",
                S = a.reference[C] + a.reference[u] - m[u] - a.floating[C],
                I = m[u] - a.reference[u],
                E = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(c));
            let N = E ? E[x] : 0;
            (!N || !await (s.isElement == null ? void 0 : s.isElement(E))) && (N = i.floating[x] || a.floating[C]);
            const A = S / 2 - I / 2,
                j = N / 2 - v[C] / 2 - 1,
                R = Mn(p[h], j),
                F = Mn(p[f], j),
                L = R,
                Q = N - v[C] - F,
                O = N / 2 - v[C] / 2 + A,
                G = Kl(L, O, Q),
                z = !l.arrow && ur(r) != null && O !== G && a.reference[C] / 2 - (O < L ? R : F) - v[C] / 2 < 0,
                V = z ? O < L ? O - L : O - Q : 0;
            return {
                [u]: m[u] + V,
                data: {
                    [u]: G,
                    centerOffset: O - G - V,
                    ...z && {
                        alignmentOffset: V
                    }
                },
                reset: z
            }
        }
    }),
    Ly = function(e) {
        return e === void 0 && (e = {}), {
            name: "flip",
            options: e,
            async fn(t) {
                var n, o;
                const {
                    placement: r,
                    middlewareData: a,
                    rects: s,
                    initialPlacement: i,
                    platform: l,
                    elements: c
                } = t, {
                    mainAxis: d = !0,
                    crossAxis: p = !0,
                    fallbackPlacements: m,
                    fallbackStrategy: u = "bestFit",
                    fallbackAxisSideDirection: C = "none",
                    flipAlignment: v = !0,
                    ...y
                } = qt(e, t);
                if ((n = a.arrow) != null && n.alignmentOffset) return {};
                const h = Zt(r),
                    f = Rt(i),
                    x = Zt(i) === i,
                    S = await (l.isRTL == null ? void 0 : l.isRTL(c.floating)),
                    I = m || (x || !v ? [Ts(i)] : Ay(i)),
                    E = C !== "none";
                !m && E && I.push(...jy(i, v, C, S));
                const N = [i, ...I],
                    A = await na(t, y),
                    j = [];
                let R = ((o = a.flip) == null ? void 0 : o.overflows) || [];
                if (d && j.push(A[h]), p) {
                    const O = Py(r, s, S);
                    j.push(A[O[0]], A[O[1]])
                }
                if (R = [...R, {
                        placement: r,
                        overflows: j
                    }], !j.every(O => O <= 0)) {
                    var F, L;
                    const O = (((F = a.flip) == null ? void 0 : F.index) || 0) + 1,
                        G = N[O];
                    if (G && (!(p === "alignment" ? f !== Rt(G) : !1) || R.every(b => b.overflows[0] > 0 && Rt(b.placement) === f))) return {
                        data: {
                            index: O,
                            overflows: R
                        },
                        reset: {
                            placement: G
                        }
                    };
                    let z = (L = R.filter(V => V.overflows[0] <= 0).sort((V, b) => V.overflows[1] - b.overflows[1])[0]) == null ? void 0 : L.placement;
                    if (!z) switch (u) {
                        case "bestFit":
                            {
                                var Q;
                                const V = (Q = R.filter(b => {
                                    if (E) {
                                        const P = Rt(b.placement);
                                        return P === f || P === "y"
                                    }
                                    return !0
                                }).map(b => [b.placement, b.overflows.filter(P => P > 0).reduce((P, _) => P + _, 0)]).sort((b, P) => b[1] - P[1])[0]) == null ? void 0 : Q[0];V && (z = V);
                                break
                            }
                        case "initialPlacement":
                            z = i;
                            break
                    }
                    if (r !== z) return {
                        reset: {
                            placement: z
                        }
                    }
                }
                return {}
            }
        }
    };

function Yu(e, t) {
    return {
        top: e.top - t.height,
        right: e.right - t.width,
        bottom: e.bottom - t.height,
        left: e.left - t.width
    }
}

function Gu(e) {
    return Ey.some(t => e[t] >= 0)
}
const By = function(e) {
        return e === void 0 && (e = {}), {
            name: "hide",
            options: e,
            async fn(t) {
                const {
                    rects: n
                } = t, {
                    strategy: o = "referenceHidden",
                    ...r
                } = qt(e, t);
                switch (o) {
                    case "referenceHidden":
                        {
                            const a = await na(t, { ...r,
                                    elementContext: "reference"
                                }),
                                s = Yu(a, n.reference);
                            return {
                                data: {
                                    referenceHiddenOffsets: s,
                                    referenceHidden: Gu(s)
                                }
                            }
                        }
                    case "escaped":
                        {
                            const a = await na(t, { ...r,
                                    altBoundary: !0
                                }),
                                s = Yu(a, n.floating);
                            return {
                                data: {
                                    escapedOffsets: s,
                                    escaped: Gu(s)
                                }
                            }
                        }
                    default:
                        return {}
                }
            }
        }
    },
    Ph = new Set(["left", "top"]);
async function Fy(e, t) {
    const {
        placement: n,
        platform: o,
        elements: r
    } = e, a = await (o.isRTL == null ? void 0 : o.isRTL(r.floating)), s = Zt(n), i = ur(n), l = Rt(n) === "y", c = Ph.has(s) ? -1 : 1, d = a && l ? -1 : 1, p = qt(t, e);
    let {
        mainAxis: m,
        crossAxis: u,
        alignmentAxis: C
    } = typeof p == "number" ? {
        mainAxis: p,
        crossAxis: 0,
        alignmentAxis: null
    } : {
        mainAxis: p.mainAxis || 0,
        crossAxis: p.crossAxis || 0,
        alignmentAxis: p.alignmentAxis
    };
    return i && typeof C == "number" && (u = i === "end" ? C * -1 : C), l ? {
        x: u * d,
        y: m * c
    } : {
        x: m * c,
        y: u * d
    }
}
const zy = function(e) {
        return e === void 0 && (e = 0), {
            name: "offset",
            options: e,
            async fn(t) {
                var n, o;
                const {
                    x: r,
                    y: a,
                    placement: s,
                    middlewareData: i
                } = t, l = await Fy(t, e);
                return s === ((n = i.offset) == null ? void 0 : n.placement) && (o = i.arrow) != null && o.alignmentOffset ? {} : {
                    x: r + l.x,
                    y: a + l.y,
                    data: { ...l,
                        placement: s
                    }
                }
            }
        }
    },
    $y = function(e) {
        return e === void 0 && (e = {}), {
            name: "shift",
            options: e,
            async fn(t) {
                const {
                    x: n,
                    y: o,
                    placement: r
                } = t, {
                    mainAxis: a = !0,
                    crossAxis: s = !1,
                    limiter: i = {
                        fn: y => {
                            let {
                                x: h,
                                y: f
                            } = y;
                            return {
                                x: h,
                                y: f
                            }
                        }
                    },
                    ...l
                } = qt(e, t), c = {
                    x: n,
                    y: o
                }, d = await na(t, l), p = Rt(Zt(r)), m = rd(p);
                let u = c[m],
                    C = c[p];
                if (a) {
                    const y = m === "y" ? "top" : "left",
                        h = m === "y" ? "bottom" : "right",
                        f = u + d[y],
                        x = u - d[h];
                    u = Kl(f, u, x)
                }
                if (s) {
                    const y = p === "y" ? "top" : "left",
                        h = p === "y" ? "bottom" : "right",
                        f = C + d[y],
                        x = C - d[h];
                    C = Kl(f, C, x)
                }
                const v = i.fn({ ...t,
                    [m]: u,
                    [p]: C
                });
                return { ...v,
                    data: {
                        x: v.x - n,
                        y: v.y - o,
                        enabled: {
                            [m]: a,
                            [p]: s
                        }
                    }
                }
            }
        }
    },
    Uy = function(e) {
        return e === void 0 && (e = {}), {
            options: e,
            fn(t) {
                const {
                    x: n,
                    y: o,
                    placement: r,
                    rects: a,
                    middlewareData: s
                } = t, {
                    offset: i = 0,
                    mainAxis: l = !0,
                    crossAxis: c = !0
                } = qt(e, t), d = {
                    x: n,
                    y: o
                }, p = Rt(r), m = rd(p);
                let u = d[m],
                    C = d[p];
                const v = qt(i, t),
                    y = typeof v == "number" ? {
                        mainAxis: v,
                        crossAxis: 0
                    } : {
                        mainAxis: 0,
                        crossAxis: 0,
                        ...v
                    };
                if (l) {
                    const x = m === "y" ? "height" : "width",
                        S = a.reference[m] - a.floating[x] + y.mainAxis,
                        I = a.reference[m] + a.reference[x] - y.mainAxis;
                    u < S ? u = S : u > I && (u = I)
                }
                if (c) {
                    var h, f;
                    const x = m === "y" ? "width" : "height",
                        S = Ph.has(Zt(r)),
                        I = a.reference[p] - a.floating[x] + (S && ((h = s.offset) == null ? void 0 : h[p]) || 0) + (S ? 0 : y.crossAxis),
                        E = a.reference[p] + a.reference[x] + (S ? 0 : ((f = s.offset) == null ? void 0 : f[p]) || 0) - (S ? y.crossAxis : 0);
                    C < I ? C = I : C > E && (C = E)
                }
                return {
                    [m]: u,
                    [p]: C
                }
            }
        }
    },
    Vy = function(e) {
        return e === void 0 && (e = {}), {
            name: "size",
            options: e,
            async fn(t) {
                var n, o;
                const {
                    placement: r,
                    rects: a,
                    platform: s,
                    elements: i
                } = t, {
                    apply: l = () => {},
                    ...c
                } = qt(e, t), d = await na(t, c), p = Zt(r), m = ur(r), u = Rt(r) === "y", {
                    width: C,
                    height: v
                } = a.floating;
                let y, h;
                p === "top" || p === "bottom" ? (y = p, h = m === (await (s.isRTL == null ? void 0 : s.isRTL(i.floating)) ? "start" : "end") ? "left" : "right") : (h = p, y = m === "end" ? "top" : "bottom");
                const f = v - d.top - d.bottom,
                    x = C - d.left - d.right,
                    S = Mn(v - d[y], f),
                    I = Mn(C - d[h], x),
                    E = !t.middlewareData.shift;
                let N = S,
                    A = I;
                if ((n = t.middlewareData.shift) != null && n.enabled.x && (A = x), (o = t.middlewareData.shift) != null && o.enabled.y && (N = f), E && !m) {
                    const R = Ye(d.left, 0),
                        F = Ye(d.right, 0),
                        L = Ye(d.top, 0),
                        Q = Ye(d.bottom, 0);
                    u ? A = C - 2 * (R !== 0 || F !== 0 ? R + F : Ye(d.left, d.right)) : N = v - 2 * (L !== 0 || Q !== 0 ? L + Q : Ye(d.top, d.bottom))
                }
                await l({ ...t,
                    availableWidth: A,
                    availableHeight: N
                });
                const j = await s.getDimensions(i.floating);
                return C !== j.width || v !== j.height ? {
                    reset: {
                        rects: !0
                    }
                } : {}
            }
        }
    };

function ti() {
    return typeof window < "u"
}

function pr(e) {
    return Ah(e) ? (e.nodeName || "").toLowerCase() : "#document"
}

function qe(e) {
    var t;
    return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window
}

function Bt(e) {
    var t;
    return (t = (Ah(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement
}

function Ah(e) {
    return ti() ? e instanceof Node || e instanceof qe(e).Node : !1
}

function Et(e) {
    return ti() ? e instanceof Element || e instanceof qe(e).Element : !1
}

function Mt(e) {
    return ti() ? e instanceof HTMLElement || e instanceof qe(e).HTMLElement : !1
}

function Xu(e) {
    return !ti() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof qe(e).ShadowRoot
}
const Hy = new Set(["inline", "contents"]);

function ha(e) {
    const {
        overflow: t,
        overflowX: n,
        overflowY: o,
        display: r
    } = Nt(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && !Hy.has(r)
}
const Wy = new Set(["table", "td", "th"]);

function Qy(e) {
    return Wy.has(pr(e))
}
const Ky = [":popover-open", ":modal"];

function ni(e) {
    return Ky.some(t => {
        try {
            return e.matches(t)
        } catch {
            return !1
        }
    })
}
const Yy = ["transform", "translate", "scale", "rotate", "perspective"],
    Gy = ["transform", "translate", "scale", "rotate", "perspective", "filter"],
    Xy = ["paint", "layout", "strict", "content"];

function id(e) {
    const t = ld(),
        n = Et(e) ? Nt(e) : e;
    return Yy.some(o => n[o] ? n[o] !== "none" : !1) || (n.containerType ? n.containerType !== "normal" : !1) || !t && (n.backdropFilter ? n.backdropFilter !== "none" : !1) || !t && (n.filter ? n.filter !== "none" : !1) || Gy.some(o => (n.willChange || "").includes(o)) || Xy.some(o => (n.contain || "").includes(o))
}

function qy(e) {
    let t = Ln(e);
    for (; Mt(t) && !ar(t);) {
        if (id(t)) return t;
        if (ni(t)) return null;
        t = Ln(t)
    }
    return null
}

function ld() {
    return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none")
}
const Zy = new Set(["html", "body", "#document"]);

function ar(e) {
    return Zy.has(pr(e))
}

function Nt(e) {
    return qe(e).getComputedStyle(e)
}

function oi(e) {
    return Et(e) ? {
        scrollLeft: e.scrollLeft,
        scrollTop: e.scrollTop
    } : {
        scrollLeft: e.scrollX,
        scrollTop: e.scrollY
    }
}

function Ln(e) {
    if (pr(e) === "html") return e;
    const t = e.assignedSlot || e.parentNode || Xu(e) && e.host || Bt(e);
    return Xu(t) ? t.host : t
}

function Th(e) {
    const t = Ln(e);
    return ar(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : Mt(t) && ha(t) ? t : Th(t)
}

function oa(e, t, n) {
    var o;
    t === void 0 && (t = []), n === void 0 && (n = !0);
    const r = Th(e),
        a = r === ((o = e.ownerDocument) == null ? void 0 : o.body),
        s = qe(r);
    if (a) {
        const i = Gl(s);
        return t.concat(s, s.visualViewport || [], ha(r) ? r : [], i && n ? oa(i) : [])
    }
    return t.concat(r, oa(r, [], n))
}

function Gl(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
}

function Dh(e) {
    const t = Nt(e);
    let n = parseFloat(t.width) || 0,
        o = parseFloat(t.height) || 0;
    const r = Mt(e),
        a = r ? e.offsetWidth : n,
        s = r ? e.offsetHeight : o,
        i = As(n) !== a || As(o) !== s;
    return i && (n = a, o = s), {
        width: n,
        height: o,
        $: i
    }
}

function cd(e) {
    return Et(e) ? e : e.contextElement
}

function Uo(e) {
    const t = cd(e);
    if (!Mt(t)) return _t(1);
    const n = t.getBoundingClientRect(),
        {
            width: o,
            height: r,
            $: a
        } = Dh(t);
    let s = (a ? As(n.width) : n.width) / o,
        i = (a ? As(n.height) : n.height) / r;
    return (!s || !Number.isFinite(s)) && (s = 1), (!i || !Number.isFinite(i)) && (i = 1), {
        x: s,
        y: i
    }
}
const Jy = _t(0);

function Rh(e) {
    const t = qe(e);
    return !ld() || !t.visualViewport ? Jy : {
        x: t.visualViewport.offsetLeft,
        y: t.visualViewport.offsetTop
    }
}

function e1(e, t, n) {
    return t === void 0 && (t = !1), !n || t && n !== qe(e) ? !1 : t
}

function fo(e, t, n, o) {
    t === void 0 && (t = !1), n === void 0 && (n = !1);
    const r = e.getBoundingClientRect(),
        a = cd(e);
    let s = _t(1);
    t && (o ? Et(o) && (s = Uo(o)) : s = Uo(e));
    const i = e1(a, n, o) ? Rh(a) : _t(0);
    let l = (r.left + i.x) / s.x,
        c = (r.top + i.y) / s.y,
        d = r.width / s.x,
        p = r.height / s.y;
    if (a) {
        const m = qe(a),
            u = o && Et(o) ? qe(o) : o;
        let C = m,
            v = Gl(C);
        for (; v && o && u !== C;) {
            const y = Uo(v),
                h = v.getBoundingClientRect(),
                f = Nt(v),
                x = h.left + (v.clientLeft + parseFloat(f.paddingLeft)) * y.x,
                S = h.top + (v.clientTop + parseFloat(f.paddingTop)) * y.y;
            l *= y.x, c *= y.y, d *= y.x, p *= y.y, l += x, c += S, C = qe(v), v = Gl(C)
        }
    }
    return Ds({
        width: d,
        height: p,
        x: l,
        y: c
    })
}

function dd(e, t) {
    const n = oi(e).scrollLeft;
    return t ? t.left + n : fo(Bt(e)).left + n
}

function jh(e, t, n) {
    n === void 0 && (n = !1);
    const o = e.getBoundingClientRect(),
        r = o.left + t.scrollLeft - (n ? 0 : dd(e, o)),
        a = o.top + t.scrollTop;
    return {
        x: r,
        y: a
    }
}

function t1(e) {
    let {
        elements: t,
        rect: n,
        offsetParent: o,
        strategy: r
    } = e;
    const a = r === "fixed",
        s = Bt(o),
        i = t ? ni(t.floating) : !1;
    if (o === s || i && a) return n;
    let l = {
            scrollLeft: 0,
            scrollTop: 0
        },
        c = _t(1);
    const d = _t(0),
        p = Mt(o);
    if ((p || !p && !a) && ((pr(o) !== "body" || ha(s)) && (l = oi(o)), Mt(o))) {
        const u = fo(o);
        c = Uo(o), d.x = u.x + o.clientLeft, d.y = u.y + o.clientTop
    }
    const m = s && !p && !a ? jh(s, l, !0) : _t(0);
    return {
        width: n.width * c.x,
        height: n.height * c.y,
        x: n.x * c.x - l.scrollLeft * c.x + d.x + m.x,
        y: n.y * c.y - l.scrollTop * c.y + d.y + m.y
    }
}

function n1(e) {
    return Array.from(e.getClientRects())
}

function o1(e) {
    const t = Bt(e),
        n = oi(e),
        o = e.ownerDocument.body,
        r = Ye(t.scrollWidth, t.clientWidth, o.scrollWidth, o.clientWidth),
        a = Ye(t.scrollHeight, t.clientHeight, o.scrollHeight, o.clientHeight);
    let s = -n.scrollLeft + dd(e);
    const i = -n.scrollTop;
    return Nt(o).direction === "rtl" && (s += Ye(t.clientWidth, o.clientWidth) - r), {
        width: r,
        height: a,
        x: s,
        y: i
    }
}

function r1(e, t) {
    const n = qe(e),
        o = Bt(e),
        r = n.visualViewport;
    let a = o.clientWidth,
        s = o.clientHeight,
        i = 0,
        l = 0;
    if (r) {
        a = r.width, s = r.height;
        const c = ld();
        (!c || c && t === "fixed") && (i = r.offsetLeft, l = r.offsetTop)
    }
    return {
        width: a,
        height: s,
        x: i,
        y: l
    }
}
const a1 = new Set(["absolute", "fixed"]);

function s1(e, t) {
    const n = fo(e, !0, t === "fixed"),
        o = n.top + e.clientTop,
        r = n.left + e.clientLeft,
        a = Mt(e) ? Uo(e) : _t(1),
        s = e.clientWidth * a.x,
        i = e.clientHeight * a.y,
        l = r * a.x,
        c = o * a.y;
    return {
        width: s,
        height: i,
        x: l,
        y: c
    }
}

function qu(e, t, n) {
    let o;
    if (t === "viewport") o = r1(e, n);
    else if (t === "document") o = o1(Bt(e));
    else if (Et(t)) o = s1(t, n);
    else {
        const r = Rh(e);
        o = {
            x: t.x - r.x,
            y: t.y - r.y,
            width: t.width,
            height: t.height
        }
    }
    return Ds(o)
}

function Oh(e, t) {
    const n = Ln(e);
    return n === t || !Et(n) || ar(n) ? !1 : Nt(n).position === "fixed" || Oh(n, t)
}

function i1(e, t) {
    const n = t.get(e);
    if (n) return n;
    let o = oa(e, [], !1).filter(i => Et(i) && pr(i) !== "body"),
        r = null;
    const a = Nt(e).position === "fixed";
    let s = a ? Ln(e) : e;
    for (; Et(s) && !ar(s);) {
        const i = Nt(s),
            l = id(s);
        !l && i.position === "fixed" && (r = null), (a ? !l && !r : !l && i.position === "static" && !!r && a1.has(r.position) || ha(s) && !l && Oh(e, s)) ? o = o.filter(d => d !== s) : r = i, s = Ln(s)
    }
    return t.set(e, o), o
}

function l1(e) {
    let {
        element: t,
        boundary: n,
        rootBoundary: o,
        strategy: r
    } = e;
    const s = [...n === "clippingAncestors" ? ni(t) ? [] : i1(t, this._c) : [].concat(n), o],
        i = s[0],
        l = s.reduce((c, d) => {
            const p = qu(t, d, r);
            return c.top = Ye(p.top, c.top), c.right = Mn(p.right, c.right), c.bottom = Mn(p.bottom, c.bottom), c.left = Ye(p.left, c.left), c
        }, qu(t, i, r));
    return {
        width: l.right - l.left,
        height: l.bottom - l.top,
        x: l.left,
        y: l.top
    }
}

function c1(e) {
    const {
        width: t,
        height: n
    } = Dh(e);
    return {
        width: t,
        height: n
    }
}

function d1(e, t, n) {
    const o = Mt(t),
        r = Bt(t),
        a = n === "fixed",
        s = fo(e, !0, a, t);
    let i = {
        scrollLeft: 0,
        scrollTop: 0
    };
    const l = _t(0);

    function c() {
        l.x = dd(r)
    }
    if (o || !o && !a)
        if ((pr(t) !== "body" || ha(r)) && (i = oi(t)), o) {
            const u = fo(t, !0, a, t);
            l.x = u.x + t.clientLeft, l.y = u.y + t.clientTop
        } else r && c();
    a && !o && r && c();
    const d = r && !o && !a ? jh(r, i) : _t(0),
        p = s.left + i.scrollLeft - l.x - d.x,
        m = s.top + i.scrollTop - l.y - d.y;
    return {
        x: p,
        y: m,
        width: s.width,
        height: s.height
    }
}

function Qi(e) {
    return Nt(e).position === "static"
}

function Zu(e, t) {
    if (!Mt(e) || Nt(e).position === "fixed") return null;
    if (t) return t(e);
    let n = e.offsetParent;
    return Bt(e) === n && (n = n.ownerDocument.body), n
}

function _h(e, t) {
    const n = qe(e);
    if (ni(e)) return n;
    if (!Mt(e)) {
        let r = Ln(e);
        for (; r && !ar(r);) {
            if (Et(r) && !Qi(r)) return r;
            r = Ln(r)
        }
        return n
    }
    let o = Zu(e, t);
    for (; o && Qy(o) && Qi(o);) o = Zu(o, t);
    return o && ar(o) && Qi(o) && !id(o) ? n : o || qy(e) || n
}
const u1 = async function(e) {
    const t = this.getOffsetParent || _h,
        n = this.getDimensions,
        o = await n(e.floating);
    return {
        reference: d1(e.reference, await t(e.floating), e.strategy),
        floating: {
            x: 0,
            y: 0,
            width: o.width,
            height: o.height
        }
    }
};

function p1(e) {
    return Nt(e).direction === "rtl"
}
const f1 = {
    convertOffsetParentRelativeRectToViewportRelativeRect: t1,
    getDocumentElement: Bt,
    getClippingRect: l1,
    getOffsetParent: _h,
    getElementRects: u1,
    getClientRects: n1,
    getDimensions: c1,
    getScale: Uo,
    isElement: Et,
    isRTL: p1
};

function Mh(e, t) {
    return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
}

function m1(e, t) {
    let n = null,
        o;
    const r = Bt(e);

    function a() {
        var i;
        clearTimeout(o), (i = n) == null || i.disconnect(), n = null
    }

    function s(i, l) {
        i === void 0 && (i = !1), l === void 0 && (l = 1), a();
        const c = e.getBoundingClientRect(),
            {
                left: d,
                top: p,
                width: m,
                height: u
            } = c;
        if (i || t(), !m || !u) return;
        const C = za(p),
            v = za(r.clientWidth - (d + m)),
            y = za(r.clientHeight - (p + u)),
            h = za(d),
            x = {
                rootMargin: -C + "px " + -v + "px " + -y + "px " + -h + "px",
                threshold: Ye(0, Mn(1, l)) || 1
            };
        let S = !0;

        function I(E) {
            const N = E[0].intersectionRatio;
            if (N !== l) {
                if (!S) return s();
                N ? s(!1, N) : o = setTimeout(() => {
                    s(!1, 1e-7)
                }, 1e3)
            }
            N === 1 && !Mh(c, e.getBoundingClientRect()) && s(), S = !1
        }
        try {
            n = new IntersectionObserver(I, { ...x,
                root: r.ownerDocument
            })
        } catch {
            n = new IntersectionObserver(I, x)
        }
        n.observe(e)
    }
    return s(!0), a
}

function h1(e, t, n, o) {
    o === void 0 && (o = {});
    const {
        ancestorScroll: r = !0,
        ancestorResize: a = !0,
        elementResize: s = typeof ResizeObserver == "function",
        layoutShift: i = typeof IntersectionObserver == "function",
        animationFrame: l = !1
    } = o, c = cd(e), d = r || a ? [...c ? oa(c) : [], ...oa(t)] : [];
    d.forEach(h => {
        r && h.addEventListener("scroll", n, {
            passive: !0
        }), a && h.addEventListener("resize", n)
    });
    const p = c && i ? m1(c, n) : null;
    let m = -1,
        u = null;
    s && (u = new ResizeObserver(h => {
        let [f] = h;
        f && f.target === c && u && (u.unobserve(t), cancelAnimationFrame(m), m = requestAnimationFrame(() => {
            var x;
            (x = u) == null || x.observe(t)
        })), n()
    }), c && !l && u.observe(c), u.observe(t));
    let C, v = l ? fo(e) : null;
    l && y();

    function y() {
        const h = fo(e);
        v && !Mh(v, h) && n(), v = h, C = requestAnimationFrame(y)
    }
    return n(), () => {
        var h;
        d.forEach(f => {
            r && f.removeEventListener("scroll", n), a && f.removeEventListener("resize", n)
        }), p == null || p(), (h = u) == null || h.disconnect(), u = null, l && cancelAnimationFrame(C)
    }
}
const x1 = zy,
    v1 = $y,
    g1 = Ly,
    y1 = Vy,
    w1 = By,
    Ju = My,
    C1 = Uy,
    S1 = (e, t, n) => {
        const o = new Map,
            r = {
                platform: f1,
                ...n
            },
            a = { ...r.platform,
                _c: o
            };
        return _y(e, t, { ...r,
            platform: a
        })
    };
var I1 = typeof document < "u",
    E1 = function() {},
    ns = I1 ? w.useLayoutEffect : E1;

function Rs(e, t) {
    if (e === t) return !0;
    if (typeof e != typeof t) return !1;
    if (typeof e == "function" && e.toString() === t.toString()) return !0;
    let n, o, r;
    if (e && t && typeof e == "object") {
        if (Array.isArray(e)) {
            if (n = e.length, n !== t.length) return !1;
            for (o = n; o-- !== 0;)
                if (!Rs(e[o], t[o])) return !1;
            return !0
        }
        if (r = Object.keys(e), n = r.length, n !== Object.keys(t).length) return !1;
        for (o = n; o-- !== 0;)
            if (!{}.hasOwnProperty.call(t, r[o])) return !1;
        for (o = n; o-- !== 0;) {
            const a = r[o];
            if (!(a === "_owner" && e.$$typeof) && !Rs(e[a], t[a])) return !1
        }
        return !0
    }
    return e !== e && t !== t
}

function Lh(e) {
    return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
}

function ep(e, t) {
    const n = Lh(e);
    return Math.round(t * n) / n
}

function Ki(e) {
    const t = w.useRef(e);
    return ns(() => {
        t.current = e
    }), t
}

function N1(e) {
    e === void 0 && (e = {});
    const {
        placement: t = "bottom",
        strategy: n = "absolute",
        middleware: o = [],
        platform: r,
        elements: {
            reference: a,
            floating: s
        } = {},
        transform: i = !0,
        whileElementsMounted: l,
        open: c
    } = e, [d, p] = w.useState({
        x: 0,
        y: 0,
        strategy: n,
        placement: t,
        middlewareData: {},
        isPositioned: !1
    }), [m, u] = w.useState(o);
    Rs(m, o) || u(o);
    const [C, v] = w.useState(null), [y, h] = w.useState(null), f = w.useCallback(b => {
        b !== E.current && (E.current = b, v(b))
    }, []), x = w.useCallback(b => {
        b !== N.current && (N.current = b, h(b))
    }, []), S = a || C, I = s || y, E = w.useRef(null), N = w.useRef(null), A = w.useRef(d), j = l != null, R = Ki(l), F = Ki(r), L = Ki(c), Q = w.useCallback(() => {
        if (!E.current || !N.current) return;
        const b = {
            placement: t,
            strategy: n,
            middleware: m
        };
        F.current && (b.platform = F.current), S1(E.current, N.current, b).then(P => {
            const _ = { ...P,
                isPositioned: L.current !== !1
            };
            O.current && !Rs(A.current, _) && (A.current = _, fa.flushSync(() => {
                p(_)
            }))
        })
    }, [m, t, n, F, L]);
    ns(() => {
        c === !1 && A.current.isPositioned && (A.current.isPositioned = !1, p(b => ({ ...b,
            isPositioned: !1
        })))
    }, [c]);
    const O = w.useRef(!1);
    ns(() => (O.current = !0, () => {
        O.current = !1
    }), []), ns(() => {
        if (S && (E.current = S), I && (N.current = I), S && I) {
            if (R.current) return R.current(S, I, Q);
            Q()
        }
    }, [S, I, Q, R, j]);
    const G = w.useMemo(() => ({
            reference: E,
            floating: N,
            setReference: f,
            setFloating: x
        }), [f, x]),
        z = w.useMemo(() => ({
            reference: S,
            floating: I
        }), [S, I]),
        V = w.useMemo(() => {
            const b = {
                position: n,
                left: 0,
                top: 0
            };
            if (!z.floating) return b;
            const P = ep(z.floating, d.x),
                _ = ep(z.floating, d.y);
            return i ? { ...b,
                transform: "translate(" + P + "px, " + _ + "px)",
                ...Lh(z.floating) >= 1.5 && {
                    willChange: "transform"
                }
            } : {
                position: n,
                left: P,
                top: _
            }
        }, [n, i, z.floating, d.x, d.y]);
    return w.useMemo(() => ({ ...d,
        update: Q,
        refs: G,
        elements: z,
        floatingStyles: V
    }), [d, Q, G, z, V])
}
const k1 = e => {
        function t(n) {
            return {}.hasOwnProperty.call(n, "current")
        }
        return {
            name: "arrow",
            options: e,
            fn(n) {
                const {
                    element: o,
                    padding: r
                } = typeof e == "function" ? e(n) : e;
                return o && t(o) ? o.current != null ? Ju({
                    element: o.current,
                    padding: r
                }).fn(n) : {} : o ? Ju({
                    element: o,
                    padding: r
                }).fn(n) : {}
            }
        }
    },
    b1 = (e, t) => ({ ...x1(e),
        options: [e, t]
    }),
    P1 = (e, t) => ({ ...v1(e),
        options: [e, t]
    }),
    A1 = (e, t) => ({ ...C1(e),
        options: [e, t]
    }),
    T1 = (e, t) => ({ ...g1(e),
        options: [e, t]
    }),
    D1 = (e, t) => ({ ...y1(e),
        options: [e, t]
    }),
    R1 = (e, t) => ({ ...w1(e),
        options: [e, t]
    }),
    j1 = (e, t) => ({ ...k1(e),
        options: [e, t]
    });
var O1 = "Arrow",
    Bh = w.forwardRef((e, t) => {
        const {
            children: n,
            width: o = 10,
            height: r = 5,
            ...a
        } = e;
        return g.jsx(Qe.svg, { ...a,
            ref: t,
            width: o,
            height: r,
            viewBox: "0 0 30 10",
            preserveAspectRatio: "none",
            children: e.asChild ? n : g.jsx("polygon", {
                points: "0,0 30,0 15,10"
            })
        })
    });
Bh.displayName = O1;
var _1 = Bh;

function M1(e) {
    const [t, n] = w.useState(void 0);
    return _n(() => {
        if (e) {
            n({
                width: e.offsetWidth,
                height: e.offsetHeight
            });
            const o = new ResizeObserver(r => {
                if (!Array.isArray(r) || !r.length) return;
                const a = r[0];
                let s, i;
                if ("borderBoxSize" in a) {
                    const l = a.borderBoxSize,
                        c = Array.isArray(l) ? l[0] : l;
                    s = c.inlineSize, i = c.blockSize
                } else s = e.offsetWidth, i = e.offsetHeight;
                n({
                    width: s,
                    height: i
                })
            });
            return o.observe(e, {
                box: "border-box"
            }), () => o.unobserve(e)
        } else n(void 0)
    }, [e]), t
}
var Fh = "Popper",
    [zh, $h] = Zs(Fh),
    [jC, Uh] = zh(Fh),
    Vh = "PopperAnchor",
    Hh = w.forwardRef((e, t) => {
        const {
            __scopePopper: n,
            virtualRef: o,
            ...r
        } = e, a = Uh(Vh, n), s = w.useRef(null), i = It(t, s);
        return w.useEffect(() => {
            a.onAnchorChange((o == null ? void 0 : o.current) || s.current)
        }), o ? null : g.jsx(Qe.div, { ...r,
            ref: i
        })
    });
Hh.displayName = Vh;
var ud = "PopperContent",
    [L1, B1] = zh(ud),
    Wh = w.forwardRef((e, t) => {
        var J, xo, en, $n, tn, vo;
        const {
            __scopePopper: n,
            side: o = "bottom",
            sideOffset: r = 0,
            align: a = "center",
            alignOffset: s = 0,
            arrowPadding: i = 0,
            avoidCollisions: l = !0,
            collisionBoundary: c = [],
            collisionPadding: d = 0,
            sticky: p = "partial",
            hideWhenDetached: m = !1,
            updatePositionStrategy: u = "optimized",
            onPlaced: C,
            ...v
        } = e, y = Uh(ud, n), [h, f] = w.useState(null), x = It(t, nn => f(nn)), [S, I] = w.useState(null), E = M1(S), N = (E == null ? void 0 : E.width) ? ? 0, A = (E == null ? void 0 : E.height) ? ? 0, j = o + (a !== "center" ? "-" + a : ""), R = typeof d == "number" ? d : {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            ...d
        }, F = Array.isArray(c) ? c : [c], L = F.length > 0, Q = {
            padding: R,
            boundary: F.filter(z1),
            altBoundary: L
        }, {
            refs: O,
            floatingStyles: G,
            placement: z,
            isPositioned: V,
            middlewareData: b
        } = N1({
            strategy: "fixed",
            placement: j,
            whileElementsMounted: (...nn) => h1(...nn, {
                animationFrame: u === "always"
            }),
            elements: {
                reference: y.anchor
            },
            middleware: [b1({
                mainAxis: r + A,
                alignmentAxis: s
            }), l && P1({
                mainAxis: !0,
                crossAxis: !1,
                limiter: p === "partial" ? A1() : void 0,
                ...Q
            }), l && T1({ ...Q
            }), D1({ ...Q,
                apply: ({
                    elements: nn,
                    rects: xa,
                    availableWidth: ui,
                    availableHeight: va
                }) => {
                    const {
                        width: pi,
                        height: fr
                    } = xa.reference, go = nn.floating.style;
                    go.setProperty("--radix-popper-available-width", `${ui}px`), go.setProperty("--radix-popper-available-height", `${va}px`), go.setProperty("--radix-popper-anchor-width", `${pi}px`), go.setProperty("--radix-popper-anchor-height", `${fr}px`)
                }
            }), S && j1({
                element: S,
                padding: i
            }), $1({
                arrowWidth: N,
                arrowHeight: A
            }), m && R1({
                strategy: "referenceHidden",
                ...Q
            })]
        }), [P, _] = Yh(z), H = On(C);
        _n(() => {
            V && (H == null || H())
        }, [V, H]);
        const B = (J = b.arrow) == null ? void 0 : J.x,
            K = (xo = b.arrow) == null ? void 0 : xo.y,
            X = ((en = b.arrow) == null ? void 0 : en.centerOffset) !== 0,
            [me, Ee] = w.useState();
        return _n(() => {
            h && Ee(window.getComputedStyle(h).zIndex)
        }, [h]), g.jsx("div", {
            ref: O.setFloating,
            "data-radix-popper-content-wrapper": "",
            style: { ...G,
                transform: V ? G.transform : "translate(0, -200%)",
                minWidth: "max-content",
                zIndex: me,
                "--radix-popper-transform-origin": [($n = b.transformOrigin) == null ? void 0 : $n.x, (tn = b.transformOrigin) == null ? void 0 : tn.y].join(" "),
                ...((vo = b.hide) == null ? void 0 : vo.referenceHidden) && {
                    visibility: "hidden",
                    pointerEvents: "none"
                }
            },
            dir: e.dir,
            children: g.jsx(L1, {
                scope: n,
                placedSide: P,
                onArrowChange: I,
                arrowX: B,
                arrowY: K,
                shouldHideArrow: X,
                children: g.jsx(Qe.div, {
                    "data-side": P,
                    "data-align": _,
                    ...v,
                    ref: x,
                    style: { ...v.style,
                        animation: V ? void 0 : "none"
                    }
                })
            })
        })
    });
Wh.displayName = ud;
var Qh = "PopperArrow",
    F1 = {
        top: "bottom",
        right: "left",
        bottom: "top",
        left: "right"
    },
    Kh = w.forwardRef(function(t, n) {
        const {
            __scopePopper: o,
            ...r
        } = t, a = B1(Qh, o), s = F1[a.placedSide];
        return g.jsx("span", {
            ref: a.onArrowChange,
            style: {
                position: "absolute",
                left: a.arrowX,
                top: a.arrowY,
                [s]: 0,
                transformOrigin: {
                    top: "",
                    right: "0 0",
                    bottom: "center 0",
                    left: "100% 0"
                }[a.placedSide],
                transform: {
                    top: "translateY(100%)",
                    right: "translateY(50%) rotate(90deg) translateX(-50%)",
                    bottom: "rotate(180deg)",
                    left: "translateY(50%) rotate(-90deg) translateX(50%)"
                }[a.placedSide],
                visibility: a.shouldHideArrow ? "hidden" : void 0
            },
            children: g.jsx(_1, { ...r,
                ref: n,
                style: { ...r.style,
                    display: "block"
                }
            })
        })
    });
Kh.displayName = Qh;

function z1(e) {
    return e !== null
}
var $1 = e => ({
    name: "transformOrigin",
    options: e,
    fn(t) {
        var y, h, f;
        const {
            placement: n,
            rects: o,
            middlewareData: r
        } = t, s = ((y = r.arrow) == null ? void 0 : y.centerOffset) !== 0, i = s ? 0 : e.arrowWidth, l = s ? 0 : e.arrowHeight, [c, d] = Yh(n), p = {
            start: "0%",
            center: "50%",
            end: "100%"
        }[d], m = (((h = r.arrow) == null ? void 0 : h.x) ? ? 0) + i / 2, u = (((f = r.arrow) == null ? void 0 : f.y) ? ? 0) + l / 2;
        let C = "",
            v = "";
        return c === "bottom" ? (C = s ? p : `${m}px`, v = `${-l}px`) : c === "top" ? (C = s ? p : `${m}px`, v = `${o.floating.height+l}px`) : c === "right" ? (C = `${-l}px`, v = s ? p : `${u}px`) : c === "left" && (C = `${o.floating.width+l}px`, v = s ? p : `${u}px`), {
            data: {
                x: C,
                y: v
            }
        }
    }
});

function Yh(e) {
    const [t, n = "center"] = e.split("-");
    return [t, n]
}
var U1 = Hh,
    V1 = Wh,
    H1 = Kh,
    [ri, OC] = Zs("Tooltip", [$h]),
    pd = $h(),
    Gh = "TooltipProvider",
    W1 = 700,
    tp = "tooltip.open",
    [Q1, Xh] = ri(Gh),
    qh = e => {
        const {
            __scopeTooltip: t,
            delayDuration: n = W1,
            skipDelayDuration: o = 300,
            disableHoverableContent: r = !1,
            children: a
        } = e, s = w.useRef(!0), i = w.useRef(!1), l = w.useRef(0);
        return w.useEffect(() => {
            const c = l.current;
            return () => window.clearTimeout(c)
        }, []), g.jsx(Q1, {
            scope: t,
            isOpenDelayedRef: s,
            delayDuration: n,
            onOpen: w.useCallback(() => {
                window.clearTimeout(l.current), s.current = !1
            }, []),
            onClose: w.useCallback(() => {
                window.clearTimeout(l.current), l.current = window.setTimeout(() => s.current = !0, o)
            }, [o]),
            isPointerInTransitRef: i,
            onPointerInTransitChange: w.useCallback(c => {
                i.current = c
            }, []),
            disableHoverableContent: r,
            children: a
        })
    };
qh.displayName = Gh;
var Zh = "Tooltip",
    [_C, ai] = ri(Zh),
    Xl = "TooltipTrigger",
    K1 = w.forwardRef((e, t) => {
        const {
            __scopeTooltip: n,
            ...o
        } = e, r = ai(Xl, n), a = Xh(Xl, n), s = pd(n), i = w.useRef(null), l = It(t, i, r.onTriggerChange), c = w.useRef(!1), d = w.useRef(!1), p = w.useCallback(() => c.current = !1, []);
        return w.useEffect(() => () => document.removeEventListener("pointerup", p), [p]), g.jsx(U1, {
            asChild: !0,
            ...s,
            children: g.jsx(Qe.button, {
                "aria-describedby": r.open ? r.contentId : void 0,
                "data-state": r.stateAttribute,
                ...o,
                ref: l,
                onPointerMove: ve(e.onPointerMove, m => {
                    m.pointerType !== "touch" && !d.current && !a.isPointerInTransitRef.current && (r.onTriggerEnter(), d.current = !0)
                }),
                onPointerLeave: ve(e.onPointerLeave, () => {
                    r.onTriggerLeave(), d.current = !1
                }),
                onPointerDown: ve(e.onPointerDown, () => {
                    r.open && r.onClose(), c.current = !0, document.addEventListener("pointerup", p, {
                        once: !0
                    })
                }),
                onFocus: ve(e.onFocus, () => {
                    c.current || r.onOpen()
                }),
                onBlur: ve(e.onBlur, r.onClose),
                onClick: ve(e.onClick, r.onClose)
            })
        })
    });
K1.displayName = Xl;
var Y1 = "TooltipPortal",
    [MC, G1] = ri(Y1, {
        forceMount: void 0
    }),
    sr = "TooltipContent",
    Jh = w.forwardRef((e, t) => {
        const n = G1(sr, e.__scopeTooltip),
            {
                forceMount: o = n.forceMount,
                side: r = "top",
                ...a
            } = e,
            s = ai(sr, e.__scopeTooltip);
        return g.jsx(Zc, {
            present: o || s.open,
            children: s.disableHoverableContent ? g.jsx(e2, {
                side: r,
                ...a,
                ref: t
            }) : g.jsx(X1, {
                side: r,
                ...a,
                ref: t
            })
        })
    }),
    X1 = w.forwardRef((e, t) => {
        const n = ai(sr, e.__scopeTooltip),
            o = Xh(sr, e.__scopeTooltip),
            r = w.useRef(null),
            a = It(t, r),
            [s, i] = w.useState(null),
            {
                trigger: l,
                onClose: c
            } = n,
            d = r.current,
            {
                onPointerInTransitChange: p
            } = o,
            m = w.useCallback(() => {
                i(null), p(!1)
            }, [p]),
            u = w.useCallback((C, v) => {
                const y = C.currentTarget,
                    h = {
                        x: C.clientX,
                        y: C.clientY
                    },
                    f = tw(h, y.getBoundingClientRect()),
                    x = nw(h, f),
                    S = ow(v.getBoundingClientRect()),
                    I = aw([...x, ...S]);
                i(I), p(!0)
            }, [p]);
        return w.useEffect(() => () => m(), [m]), w.useEffect(() => {
            if (l && d) {
                const C = y => u(y, d),
                    v = y => u(y, l);
                return l.addEventListener("pointerleave", C), d.addEventListener("pointerleave", v), () => {
                    l.removeEventListener("pointerleave", C), d.removeEventListener("pointerleave", v)
                }
            }
        }, [l, d, u, m]), w.useEffect(() => {
            if (s) {
                const C = v => {
                    const y = v.target,
                        h = {
                            x: v.clientX,
                            y: v.clientY
                        },
                        f = (l == null ? void 0 : l.contains(y)) || (d == null ? void 0 : d.contains(y)),
                        x = !rw(h, s);
                    f ? m() : x && (m(), c())
                };
                return document.addEventListener("pointermove", C), () => document.removeEventListener("pointermove", C)
            }
        }, [l, d, s, c, m]), g.jsx(e2, { ...e,
            ref: a
        })
    }),
    [q1, Z1] = ri(Zh, {
        isInside: !1
    }),
    J1 = cg("TooltipContent"),
    e2 = w.forwardRef((e, t) => {
        const {
            __scopeTooltip: n,
            children: o,
            "aria-label": r,
            onEscapeKeyDown: a,
            onPointerDownOutside: s,
            ...i
        } = e, l = ai(sr, n), c = pd(n), {
            onClose: d
        } = l;
        return w.useEffect(() => (document.addEventListener(tp, d), () => document.removeEventListener(tp, d)), [d]), w.useEffect(() => {
            if (l.trigger) {
                const p = m => {
                    const u = m.target;
                    u != null && u.contains(l.trigger) && d()
                };
                return window.addEventListener("scroll", p, {
                    capture: !0
                }), () => window.removeEventListener("scroll", p, {
                    capture: !0
                })
            }
        }, [l.trigger, d]), g.jsx(qc, {
            asChild: !0,
            disableOutsidePointerEvents: !1,
            onEscapeKeyDown: a,
            onPointerDownOutside: s,
            onFocusOutside: p => p.preventDefault(),
            onDismiss: d,
            children: g.jsxs(V1, {
                "data-state": l.stateAttribute,
                ...c,
                ...i,
                ref: t,
                style: { ...i.style,
                    "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                    "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                    "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                    "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                    "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
                },
                children: [g.jsx(J1, {
                    children: o
                }), g.jsx(q1, {
                    scope: n,
                    isInside: !0,
                    children: g.jsx(Og, {
                        id: l.contentId,
                        role: "tooltip",
                        children: r || o
                    })
                })]
            })
        })
    });
Jh.displayName = sr;
var t2 = "TooltipArrow",
    ew = w.forwardRef((e, t) => {
        const {
            __scopeTooltip: n,
            ...o
        } = e, r = pd(n);
        return Z1(t2, n).isInside ? null : g.jsx(H1, { ...r,
            ...o,
            ref: t
        })
    });
ew.displayName = t2;

function tw(e, t) {
    const n = Math.abs(t.top - e.y),
        o = Math.abs(t.bottom - e.y),
        r = Math.abs(t.right - e.x),
        a = Math.abs(t.left - e.x);
    switch (Math.min(n, o, r, a)) {
        case a:
            return "left";
        case r:
            return "right";
        case n:
            return "top";
        case o:
            return "bottom";
        default:
            throw new Error("unreachable")
    }
}

function nw(e, t, n = 5) {
    const o = [];
    switch (t) {
        case "top":
            o.push({
                x: e.x - n,
                y: e.y + n
            }, {
                x: e.x + n,
                y: e.y + n
            });
            break;
        case "bottom":
            o.push({
                x: e.x - n,
                y: e.y - n
            }, {
                x: e.x + n,
                y: e.y - n
            });
            break;
        case "left":
            o.push({
                x: e.x + n,
                y: e.y - n
            }, {
                x: e.x + n,
                y: e.y + n
            });
            break;
        case "right":
            o.push({
                x: e.x - n,
                y: e.y - n
            }, {
                x: e.x - n,
                y: e.y + n
            });
            break
    }
    return o
}

function ow(e) {
    const {
        top: t,
        right: n,
        bottom: o,
        left: r
    } = e;
    return [{
        x: r,
        y: t
    }, {
        x: n,
        y: t
    }, {
        x: n,
        y: o
    }, {
        x: r,
        y: o
    }]
}

function rw(e, t) {
    const {
        x: n,
        y: o
    } = e;
    let r = !1;
    for (let a = 0, s = t.length - 1; a < t.length; s = a++) {
        const i = t[a],
            l = t[s],
            c = i.x,
            d = i.y,
            p = l.x,
            m = l.y;
        d > o != m > o && n < (p - c) * (o - d) / (m - d) + c && (r = !r)
    }
    return r
}

function aw(e) {
    const t = e.slice();
    return t.sort((n, o) => n.x < o.x ? -1 : n.x > o.x ? 1 : n.y < o.y ? -1 : n.y > o.y ? 1 : 0), sw(t)
}

function sw(e) {
    if (e.length <= 1) return e.slice();
    const t = [];
    for (let o = 0; o < e.length; o++) {
        const r = e[o];
        for (; t.length >= 2;) {
            const a = t[t.length - 1],
                s = t[t.length - 2];
            if ((a.x - s.x) * (r.y - s.y) >= (a.y - s.y) * (r.x - s.x)) t.pop();
            else break
        }
        t.push(r)
    }
    t.pop();
    const n = [];
    for (let o = e.length - 1; o >= 0; o--) {
        const r = e[o];
        for (; n.length >= 2;) {
            const a = n[n.length - 1],
                s = n[n.length - 2];
            if ((a.x - s.x) * (r.y - s.y) >= (a.y - s.y) * (r.x - s.x)) n.pop();
            else break
        }
        n.push(r)
    }
    return n.pop(), t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n)
}
var iw = qh,
    n2 = Jh;
const lw = iw,
    cw = w.forwardRef(({
        className: e,
        sideOffset: t = 4,
        ...n
    }, o) => g.jsx(n2, {
        "data-lov-id": "src/components/ui/tooltip.tsx:16:2",
        "data-lov-name": "TooltipPrimitive.Content",
        "data-component-path": "src/components/ui/tooltip.tsx",
        "data-component-line": "16",
        "data-component-file": "tooltip.tsx",
        "data-component-name": "TooltipPrimitive.Content",
        "data-component-content": "%7B%7D",
        ref: o,
        sideOffset: t,
        className: Be("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", e),
        ...n
    }));
cw.displayName = n2.displayName;
var si = class {
        constructor() {
            this.listeners = new Set, this.subscribe = this.subscribe.bind(this)
        }
        subscribe(e) {
            return this.listeners.add(e), this.onSubscribe(), () => {
                this.listeners.delete(e), this.onUnsubscribe()
            }
        }
        hasListeners() {
            return this.listeners.size > 0
        }
        onSubscribe() {}
        onUnsubscribe() {}
    },
    ii = typeof window > "u" || "Deno" in globalThis;

function ht() {}

function dw(e, t) {
    return typeof e == "function" ? e(t) : e
}

function uw(e) {
    return typeof e == "number" && e >= 0 && e !== 1 / 0
}

function pw(e, t) {
    return Math.max(e + (t || 0) - Date.now(), 0)
}

function ql(e, t) {
    return typeof e == "function" ? e(t) : e
}

function fw(e, t) {
    return typeof e == "function" ? e(t) : e
}

function np(e, t) {
    const {
        type: n = "all",
        exact: o,
        fetchStatus: r,
        predicate: a,
        queryKey: s,
        stale: i
    } = e;
    if (s) {
        if (o) {
            if (t.queryHash !== fd(s, t.options)) return !1
        } else if (!aa(t.queryKey, s)) return !1
    }
    if (n !== "all") {
        const l = t.isActive();
        if (n === "active" && !l || n === "inactive" && l) return !1
    }
    return !(typeof i == "boolean" && t.isStale() !== i || r && r !== t.state.fetchStatus || a && !a(t))
}

function op(e, t) {
    const {
        exact: n,
        status: o,
        predicate: r,
        mutationKey: a
    } = e;
    if (a) {
        if (!t.options.mutationKey) return !1;
        if (n) {
            if (ra(t.options.mutationKey) !== ra(a)) return !1
        } else if (!aa(t.options.mutationKey, a)) return !1
    }
    return !(o && t.state.status !== o || r && !r(t))
}

function fd(e, t) {
    return ((t == null ? void 0 : t.queryKeyHashFn) || ra)(e)
}

function ra(e) {
    return JSON.stringify(e, (t, n) => Zl(n) ? Object.keys(n).sort().reduce((o, r) => (o[r] = n[r], o), {}) : n)
}

function aa(e, t) {
    return e === t ? !0 : typeof e != typeof t ? !1 : e && t && typeof e == "object" && typeof t == "object" ? Object.keys(t).every(n => aa(e[n], t[n])) : !1
}

function o2(e, t) {
    if (e === t) return e;
    const n = rp(e) && rp(t);
    if (n || Zl(e) && Zl(t)) {
        const o = n ? e : Object.keys(e),
            r = o.length,
            a = n ? t : Object.keys(t),
            s = a.length,
            i = n ? [] : {},
            l = new Set(o);
        let c = 0;
        for (let d = 0; d < s; d++) {
            const p = n ? d : a[d];
            (!n && l.has(p) || n) && e[p] === void 0 && t[p] === void 0 ? (i[p] = void 0, c++) : (i[p] = o2(e[p], t[p]), i[p] === e[p] && e[p] !== void 0 && c++)
        }
        return r === s && c === r ? e : i
    }
    return t
}

function rp(e) {
    return Array.isArray(e) && e.length === Object.keys(e).length
}

function Zl(e) {
    if (!ap(e)) return !1;
    const t = e.constructor;
    if (t === void 0) return !0;
    const n = t.prototype;
    return !(!ap(n) || !n.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(e) !== Object.prototype)
}

function ap(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}

function mw(e) {
    return new Promise(t => {
        setTimeout(t, e)
    })
}

function hw(e, t, n) {
    return typeof n.structuralSharing == "function" ? n.structuralSharing(e, t) : n.structuralSharing !== !1 ? o2(e, t) : t
}

function xw(e, t, n = 0) {
    const o = [...e, t];
    return n && o.length > n ? o.slice(1) : o
}

function vw(e, t, n = 0) {
    const o = [t, ...e];
    return n && o.length > n ? o.slice(0, -1) : o
}
var md = Symbol();

function r2(e, t) {
    return !e.queryFn && (t != null && t.initialPromise) ? () => t.initialPromise : !e.queryFn || e.queryFn === md ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn
}
var Jn, xn, Ho, vp, gw = (vp = class extends si {
        constructor() {
            super();
            Z(this, Jn);
            Z(this, xn);
            Z(this, Ho);
            U(this, Ho, t => {
                if (!ii && window.addEventListener) {
                    const n = () => t();
                    return window.addEventListener("visibilitychange", n, !1), () => {
                        window.removeEventListener("visibilitychange", n)
                    }
                }
            })
        }
        onSubscribe() {
            k(this, xn) || this.setEventListener(k(this, Ho))
        }
        onUnsubscribe() {
            var t;
            this.hasListeners() || ((t = k(this, xn)) == null || t.call(this), U(this, xn, void 0))
        }
        setEventListener(t) {
            var n;
            U(this, Ho, t), (n = k(this, xn)) == null || n.call(this), U(this, xn, t(o => {
                typeof o == "boolean" ? this.setFocused(o) : this.onFocus()
            }))
        }
        setFocused(t) {
            k(this, Jn) !== t && (U(this, Jn, t), this.onFocus())
        }
        onFocus() {
            const t = this.isFocused();
            this.listeners.forEach(n => {
                n(t)
            })
        }
        isFocused() {
            var t;
            return typeof k(this, Jn) == "boolean" ? k(this, Jn) : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !== "hidden"
        }
    }, Jn = new WeakMap, xn = new WeakMap, Ho = new WeakMap, vp),
    a2 = new gw,
    Wo, vn, Qo, gp, yw = (gp = class extends si {
        constructor() {
            super();
            Z(this, Wo, !0);
            Z(this, vn);
            Z(this, Qo);
            U(this, Qo, t => {
                if (!ii && window.addEventListener) {
                    const n = () => t(!0),
                        o = () => t(!1);
                    return window.addEventListener("online", n, !1), window.addEventListener("offline", o, !1), () => {
                        window.removeEventListener("online", n), window.removeEventListener("offline", o)
                    }
                }
            })
        }
        onSubscribe() {
            k(this, vn) || this.setEventListener(k(this, Qo))
        }
        onUnsubscribe() {
            var t;
            this.hasListeners() || ((t = k(this, vn)) == null || t.call(this), U(this, vn, void 0))
        }
        setEventListener(t) {
            var n;
            U(this, Qo, t), (n = k(this, vn)) == null || n.call(this), U(this, vn, t(this.setOnline.bind(this)))
        }
        setOnline(t) {
            k(this, Wo) !== t && (U(this, Wo, t), this.listeners.forEach(o => {
                o(t)
            }))
        }
        isOnline() {
            return k(this, Wo)
        }
    }, Wo = new WeakMap, vn = new WeakMap, Qo = new WeakMap, gp),
    js = new yw;

function ww() {
    let e, t;
    const n = new Promise((r, a) => {
        e = r, t = a
    });
    n.status = "pending", n.catch(() => {});

    function o(r) {
        Object.assign(n, r), delete n.resolve, delete n.reject
    }
    return n.resolve = r => {
        o({
            status: "fulfilled",
            value: r
        }), e(r)
    }, n.reject = r => {
        o({
            status: "rejected",
            reason: r
        }), t(r)
    }, n
}

function Cw(e) {
    return Math.min(1e3 * 2 ** e, 3e4)
}

function s2(e) {
    return (e ? ? "online") === "online" ? js.isOnline() : !0
}
var i2 = class extends Error {
    constructor(e) {
        super("CancelledError"), this.revert = e == null ? void 0 : e.revert, this.silent = e == null ? void 0 : e.silent
    }
};

function Yi(e) {
    return e instanceof i2
}

function l2(e) {
    let t = !1,
        n = 0,
        o = !1,
        r;
    const a = ww(),
        s = v => {
            var y;
            o || (m(new i2(v)), (y = e.abort) == null || y.call(e))
        },
        i = () => {
            t = !0
        },
        l = () => {
            t = !1
        },
        c = () => a2.isFocused() && (e.networkMode === "always" || js.isOnline()) && e.canRun(),
        d = () => s2(e.networkMode) && e.canRun(),
        p = v => {
            var y;
            o || (o = !0, (y = e.onSuccess) == null || y.call(e, v), r == null || r(), a.resolve(v))
        },
        m = v => {
            var y;
            o || (o = !0, (y = e.onError) == null || y.call(e, v), r == null || r(), a.reject(v))
        },
        u = () => new Promise(v => {
            var y;
            r = h => {
                (o || c()) && v(h)
            }, (y = e.onPause) == null || y.call(e)
        }).then(() => {
            var v;
            r = void 0, o || (v = e.onContinue) == null || v.call(e)
        }),
        C = () => {
            if (o) return;
            let v;
            const y = n === 0 ? e.initialPromise : void 0;
            try {
                v = y ? ? e.fn()
            } catch (h) {
                v = Promise.reject(h)
            }
            Promise.resolve(v).then(p).catch(h => {
                var E;
                if (o) return;
                const f = e.retry ? ? (ii ? 0 : 3),
                    x = e.retryDelay ? ? Cw,
                    S = typeof x == "function" ? x(n, h) : x,
                    I = f === !0 || typeof f == "number" && n < f || typeof f == "function" && f(n, h);
                if (t || !I) {
                    m(h);
                    return
                }
                n++, (E = e.onFail) == null || E.call(e, n, h), mw(S).then(() => c() ? void 0 : u()).then(() => {
                    t ? m(h) : C()
                })
            })
        };
    return {
        promise: a,
        cancel: s,
        continue: () => (r == null || r(), a),
        cancelRetry: i,
        continueRetry: l,
        canStart: d,
        start: () => (d() ? C() : u().then(C), a)
    }
}
var Sw = e => setTimeout(e, 0);

function Iw() {
    let e = [],
        t = 0,
        n = i => {
            i()
        },
        o = i => {
            i()
        },
        r = Sw;
    const a = i => {
            t ? e.push(i) : r(() => {
                n(i)
            })
        },
        s = () => {
            const i = e;
            e = [], i.length && r(() => {
                o(() => {
                    i.forEach(l => {
                        n(l)
                    })
                })
            })
        };
    return {
        batch: i => {
            let l;
            t++;
            try {
                l = i()
            } finally {
                t--, t || s()
            }
            return l
        },
        batchCalls: i => (...l) => {
            a(() => {
                i(...l)
            })
        },
        schedule: a,
        setNotifyFunction: i => {
            n = i
        },
        setBatchNotifyFunction: i => {
            o = i
        },
        setScheduler: i => {
            r = i
        }
    }
}
var Oe = Iw(),
    eo, yp, c2 = (yp = class {
        constructor() {
            Z(this, eo)
        }
        destroy() {
            this.clearGcTimeout()
        }
        scheduleGc() {
            this.clearGcTimeout(), uw(this.gcTime) && U(this, eo, setTimeout(() => {
                this.optionalRemove()
            }, this.gcTime))
        }
        updateGcTime(e) {
            this.gcTime = Math.max(this.gcTime || 0, e ? ? (ii ? 1 / 0 : 5 * 60 * 1e3))
        }
        clearGcTimeout() {
            k(this, eo) && (clearTimeout(k(this, eo)), U(this, eo, void 0))
        }
    }, eo = new WeakMap, yp),
    Ko, to, nt, no, Pe, sa, oo, xt, zt, wp, Ew = (wp = class extends c2 {
        constructor(t) {
            super();
            Z(this, xt);
            Z(this, Ko);
            Z(this, to);
            Z(this, nt);
            Z(this, no);
            Z(this, Pe);
            Z(this, sa);
            Z(this, oo);
            U(this, oo, !1), U(this, sa, t.defaultOptions), this.setOptions(t.options), this.observers = [], U(this, no, t.client), U(this, nt, k(this, no).getQueryCache()), this.queryKey = t.queryKey, this.queryHash = t.queryHash, U(this, Ko, kw(this.options)), this.state = t.state ? ? k(this, Ko), this.scheduleGc()
        }
        get meta() {
            return this.options.meta
        }
        get promise() {
            var t;
            return (t = k(this, Pe)) == null ? void 0 : t.promise
        }
        setOptions(t) {
            this.options = { ...k(this, sa),
                ...t
            }, this.updateGcTime(this.options.gcTime)
        }
        optionalRemove() {
            !this.observers.length && this.state.fetchStatus === "idle" && k(this, nt).remove(this)
        }
        setData(t, n) {
            const o = hw(this.state.data, t, this.options);
            return Ne(this, xt, zt).call(this, {
                data: o,
                type: "success",
                dataUpdatedAt: n == null ? void 0 : n.updatedAt,
                manual: n == null ? void 0 : n.manual
            }), o
        }
        setState(t, n) {
            Ne(this, xt, zt).call(this, {
                type: "setState",
                state: t,
                setStateOptions: n
            })
        }
        cancel(t) {
            var o, r;
            const n = (o = k(this, Pe)) == null ? void 0 : o.promise;
            return (r = k(this, Pe)) == null || r.cancel(t), n ? n.then(ht).catch(ht) : Promise.resolve()
        }
        destroy() {
            super.destroy(), this.cancel({
                silent: !0
            })
        }
        reset() {
            this.destroy(), this.setState(k(this, Ko))
        }
        isActive() {
            return this.observers.some(t => fw(t.options.enabled, this) !== !1)
        }
        isDisabled() {
            return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === md || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
        }
        isStatic() {
            return this.getObserversCount() > 0 ? this.observers.some(t => ql(t.options.staleTime, this) === "static") : !1
        }
        isStale() {
            return this.getObserversCount() > 0 ? this.observers.some(t => t.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated
        }
        isStaleByTime(t = 0) {
            return this.state.data === void 0 ? !0 : t === "static" ? !1 : this.state.isInvalidated ? !0 : !pw(this.state.dataUpdatedAt, t)
        }
        onFocus() {
            var n;
            const t = this.observers.find(o => o.shouldFetchOnWindowFocus());
            t == null || t.refetch({
                cancelRefetch: !1
            }), (n = k(this, Pe)) == null || n.continue()
        }
        onOnline() {
            var n;
            const t = this.observers.find(o => o.shouldFetchOnReconnect());
            t == null || t.refetch({
                cancelRefetch: !1
            }), (n = k(this, Pe)) == null || n.continue()
        }
        addObserver(t) {
            this.observers.includes(t) || (this.observers.push(t), this.clearGcTimeout(), k(this, nt).notify({
                type: "observerAdded",
                query: this,
                observer: t
            }))
        }
        removeObserver(t) {
            this.observers.includes(t) && (this.observers = this.observers.filter(n => n !== t), this.observers.length || (k(this, Pe) && (k(this, oo) ? k(this, Pe).cancel({
                revert: !0
            }) : k(this, Pe).cancelRetry()), this.scheduleGc()), k(this, nt).notify({
                type: "observerRemoved",
                query: this,
                observer: t
            }))
        }
        getObserversCount() {
            return this.observers.length
        }
        invalidate() {
            this.state.isInvalidated || Ne(this, xt, zt).call(this, {
                type: "invalidate"
            })
        }
        fetch(t, n) {
            var c, d, p;
            if (this.state.fetchStatus !== "idle") {
                if (this.state.data !== void 0 && (n != null && n.cancelRefetch)) this.cancel({
                    silent: !0
                });
                else if (k(this, Pe)) return k(this, Pe).continueRetry(), k(this, Pe).promise
            }
            if (t && this.setOptions(t), !this.options.queryFn) {
                const m = this.observers.find(u => u.options.queryFn);
                m && this.setOptions(m.options)
            }
            const o = new AbortController,
                r = m => {
                    Object.defineProperty(m, "signal", {
                        enumerable: !0,
                        get: () => (U(this, oo, !0), o.signal)
                    })
                },
                a = () => {
                    const m = r2(this.options, n),
                        C = (() => {
                            const v = {
                                client: k(this, no),
                                queryKey: this.queryKey,
                                meta: this.meta
                            };
                            return r(v), v
                        })();
                    return U(this, oo, !1), this.options.persister ? this.options.persister(m, C, this) : m(C)
                },
                i = (() => {
                    const m = {
                        fetchOptions: n,
                        options: this.options,
                        queryKey: this.queryKey,
                        client: k(this, no),
                        state: this.state,
                        fetchFn: a
                    };
                    return r(m), m
                })();
            (c = this.options.behavior) == null || c.onFetch(i, this), U(this, to, this.state), (this.state.fetchStatus === "idle" || this.state.fetchMeta !== ((d = i.fetchOptions) == null ? void 0 : d.meta)) && Ne(this, xt, zt).call(this, {
                type: "fetch",
                meta: (p = i.fetchOptions) == null ? void 0 : p.meta
            });
            const l = m => {
                var u, C, v, y;
                Yi(m) && m.silent || Ne(this, xt, zt).call(this, {
                    type: "error",
                    error: m
                }), Yi(m) || ((C = (u = k(this, nt).config).onError) == null || C.call(u, m, this), (y = (v = k(this, nt).config).onSettled) == null || y.call(v, this.state.data, m, this)), this.scheduleGc()
            };
            return U(this, Pe, l2({
                initialPromise: n == null ? void 0 : n.initialPromise,
                fn: i.fetchFn,
                abort: o.abort.bind(o),
                onSuccess: m => {
                    var u, C, v, y;
                    if (m === void 0) {
                        l(new Error(`${this.queryHash} data is undefined`));
                        return
                    }
                    try {
                        this.setData(m)
                    } catch (h) {
                        l(h);
                        return
                    }(C = (u = k(this, nt).config).onSuccess) == null || C.call(u, m, this), (y = (v = k(this, nt).config).onSettled) == null || y.call(v, m, this.state.error, this), this.scheduleGc()
                },
                onError: l,
                onFail: (m, u) => {
                    Ne(this, xt, zt).call(this, {
                        type: "failed",
                        failureCount: m,
                        error: u
                    })
                },
                onPause: () => {
                    Ne(this, xt, zt).call(this, {
                        type: "pause"
                    })
                },
                onContinue: () => {
                    Ne(this, xt, zt).call(this, {
                        type: "continue"
                    })
                },
                retry: i.options.retry,
                retryDelay: i.options.retryDelay,
                networkMode: i.options.networkMode,
                canRun: () => !0
            })), k(this, Pe).start()
        }
    }, Ko = new WeakMap, to = new WeakMap, nt = new WeakMap, no = new WeakMap, Pe = new WeakMap, sa = new WeakMap, oo = new WeakMap, xt = new WeakSet, zt = function(t) {
        const n = o => {
            switch (t.type) {
                case "failed":
                    return { ...o,
                        fetchFailureCount: t.failureCount,
                        fetchFailureReason: t.error
                    };
                case "pause":
                    return { ...o,
                        fetchStatus: "paused"
                    };
                case "continue":
                    return { ...o,
                        fetchStatus: "fetching"
                    };
                case "fetch":
                    return { ...o,
                        ...Nw(o.data, this.options),
                        fetchMeta: t.meta ? ? null
                    };
                case "success":
                    return U(this, to, void 0), { ...o,
                        data: t.data,
                        dataUpdateCount: o.dataUpdateCount + 1,
                        dataUpdatedAt: t.dataUpdatedAt ? ? Date.now(),
                        error: null,
                        isInvalidated: !1,
                        status: "success",
                        ...!t.manual && {
                            fetchStatus: "idle",
                            fetchFailureCount: 0,
                            fetchFailureReason: null
                        }
                    };
                case "error":
                    const r = t.error;
                    return Yi(r) && r.revert && k(this, to) ? { ...k(this, to),
                        fetchStatus: "idle"
                    } : { ...o,
                        error: r,
                        errorUpdateCount: o.errorUpdateCount + 1,
                        errorUpdatedAt: Date.now(),
                        fetchFailureCount: o.fetchFailureCount + 1,
                        fetchFailureReason: r,
                        fetchStatus: "idle",
                        status: "error"
                    };
                case "invalidate":
                    return { ...o,
                        isInvalidated: !0
                    };
                case "setState":
                    return { ...o,
                        ...t.state
                    }
            }
        };
        this.state = n(this.state), Oe.batch(() => {
            this.observers.forEach(o => {
                o.onQueryUpdate()
            }), k(this, nt).notify({
                query: this,
                type: "updated",
                action: t
            })
        })
    }, wp);

function Nw(e, t) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: s2(t.networkMode) ? "fetching" : "paused",
        ...e === void 0 && {
            error: null,
            status: "pending"
        }
    }
}

function kw(e) {
    const t = typeof e.initialData == "function" ? e.initialData() : e.initialData,
        n = t !== void 0,
        o = n ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
    return {
        data: t,
        dataUpdateCount: 0,
        dataUpdatedAt: n ? o ? ? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: n ? "success" : "pending",
        fetchStatus: "idle"
    }
}
var Pt, Cp, bw = (Cp = class extends si {
        constructor(t = {}) {
            super();
            Z(this, Pt);
            this.config = t, U(this, Pt, new Map)
        }
        build(t, n, o) {
            const r = n.queryKey,
                a = n.queryHash ? ? fd(r, n);
            let s = this.get(a);
            return s || (s = new Ew({
                client: t,
                queryKey: r,
                queryHash: a,
                options: t.defaultQueryOptions(n),
                state: o,
                defaultOptions: t.getQueryDefaults(r)
            }), this.add(s)), s
        }
        add(t) {
            k(this, Pt).has(t.queryHash) || (k(this, Pt).set(t.queryHash, t), this.notify({
                type: "added",
                query: t
            }))
        }
        remove(t) {
            const n = k(this, Pt).get(t.queryHash);
            n && (t.destroy(), n === t && k(this, Pt).delete(t.queryHash), this.notify({
                type: "removed",
                query: t
            }))
        }
        clear() {
            Oe.batch(() => {
                this.getAll().forEach(t => {
                    this.remove(t)
                })
            })
        }
        get(t) {
            return k(this, Pt).get(t)
        }
        getAll() {
            return [...k(this, Pt).values()]
        }
        find(t) {
            const n = {
                exact: !0,
                ...t
            };
            return this.getAll().find(o => np(n, o))
        }
        findAll(t = {}) {
            const n = this.getAll();
            return Object.keys(t).length > 0 ? n.filter(o => np(t, o)) : n
        }
        notify(t) {
            Oe.batch(() => {
                this.listeners.forEach(n => {
                    n(t)
                })
            })
        }
        onFocus() {
            Oe.batch(() => {
                this.getAll().forEach(t => {
                    t.onFocus()
                })
            })
        }
        onOnline() {
            Oe.batch(() => {
                this.getAll().forEach(t => {
                    t.onOnline()
                })
            })
        }
    }, Pt = new WeakMap, Cp),
    At, Re, ro, Tt, dn, Sp, Pw = (Sp = class extends c2 {
        constructor(t) {
            super();
            Z(this, Tt);
            Z(this, At);
            Z(this, Re);
            Z(this, ro);
            this.mutationId = t.mutationId, U(this, Re, t.mutationCache), U(this, At, []), this.state = t.state || Aw(), this.setOptions(t.options), this.scheduleGc()
        }
        setOptions(t) {
            this.options = t, this.updateGcTime(this.options.gcTime)
        }
        get meta() {
            return this.options.meta
        }
        addObserver(t) {
            k(this, At).includes(t) || (k(this, At).push(t), this.clearGcTimeout(), k(this, Re).notify({
                type: "observerAdded",
                mutation: this,
                observer: t
            }))
        }
        removeObserver(t) {
            U(this, At, k(this, At).filter(n => n !== t)), this.scheduleGc(), k(this, Re).notify({
                type: "observerRemoved",
                mutation: this,
                observer: t
            })
        }
        optionalRemove() {
            k(this, At).length || (this.state.status === "pending" ? this.scheduleGc() : k(this, Re).remove(this))
        }
        continue () {
            var t;
            return ((t = k(this, ro)) == null ? void 0 : t.continue()) ? ? this.execute(this.state.variables)
        }
        async execute(t) {
            var a, s, i, l, c, d, p, m, u, C, v, y, h, f, x, S, I, E, N, A;
            const n = () => {
                Ne(this, Tt, dn).call(this, {
                    type: "continue"
                })
            };
            U(this, ro, l2({
                fn: () => this.options.mutationFn ? this.options.mutationFn(t) : Promise.reject(new Error("No mutationFn found")),
                onFail: (j, R) => {
                    Ne(this, Tt, dn).call(this, {
                        type: "failed",
                        failureCount: j,
                        error: R
                    })
                },
                onPause: () => {
                    Ne(this, Tt, dn).call(this, {
                        type: "pause"
                    })
                },
                onContinue: n,
                retry: this.options.retry ? ? 0,
                retryDelay: this.options.retryDelay,
                networkMode: this.options.networkMode,
                canRun: () => k(this, Re).canRun(this)
            }));
            const o = this.state.status === "pending",
                r = !k(this, ro).canStart();
            try {
                if (o) n();
                else {
                    Ne(this, Tt, dn).call(this, {
                        type: "pending",
                        variables: t,
                        isPaused: r
                    }), await ((s = (a = k(this, Re).config).onMutate) == null ? void 0 : s.call(a, t, this));
                    const R = await ((l = (i = this.options).onMutate) == null ? void 0 : l.call(i, t));
                    R !== this.state.context && Ne(this, Tt, dn).call(this, {
                        type: "pending",
                        context: R,
                        variables: t,
                        isPaused: r
                    })
                }
                const j = await k(this, ro).start();
                return await ((d = (c = k(this, Re).config).onSuccess) == null ? void 0 : d.call(c, j, t, this.state.context, this)), await ((m = (p = this.options).onSuccess) == null ? void 0 : m.call(p, j, t, this.state.context)), await ((C = (u = k(this, Re).config).onSettled) == null ? void 0 : C.call(u, j, null, this.state.variables, this.state.context, this)), await ((y = (v = this.options).onSettled) == null ? void 0 : y.call(v, j, null, t, this.state.context)), Ne(this, Tt, dn).call(this, {
                    type: "success",
                    data: j
                }), j
            } catch (j) {
                try {
                    throw await ((f = (h = k(this, Re).config).onError) == null ? void 0 : f.call(h, j, t, this.state.context, this)), await ((S = (x = this.options).onError) == null ? void 0 : S.call(x, j, t, this.state.context)), await ((E = (I = k(this, Re).config).onSettled) == null ? void 0 : E.call(I, void 0, j, this.state.variables, this.state.context, this)), await ((A = (N = this.options).onSettled) == null ? void 0 : A.call(N, void 0, j, t, this.state.context)), j
                } finally {
                    Ne(this, Tt, dn).call(this, {
                        type: "error",
                        error: j
                    })
                }
            } finally {
                k(this, Re).runNext(this)
            }
        }
    }, At = new WeakMap, Re = new WeakMap, ro = new WeakMap, Tt = new WeakSet, dn = function(t) {
        const n = o => {
            switch (t.type) {
                case "failed":
                    return { ...o,
                        failureCount: t.failureCount,
                        failureReason: t.error
                    };
                case "pause":
                    return { ...o,
                        isPaused: !0
                    };
                case "continue":
                    return { ...o,
                        isPaused: !1
                    };
                case "pending":
                    return { ...o,
                        context: t.context,
                        data: void 0,
                        failureCount: 0,
                        failureReason: null,
                        error: null,
                        isPaused: t.isPaused,
                        status: "pending",
                        variables: t.variables,
                        submittedAt: Date.now()
                    };
                case "success":
                    return { ...o,
                        data: t.data,
                        failureCount: 0,
                        failureReason: null,
                        error: null,
                        status: "success",
                        isPaused: !1
                    };
                case "error":
                    return { ...o,
                        data: void 0,
                        error: t.error,
                        failureCount: o.failureCount + 1,
                        failureReason: t.error,
                        isPaused: !1,
                        status: "error"
                    }
            }
        };
        this.state = n(this.state), Oe.batch(() => {
            k(this, At).forEach(o => {
                o.onMutationUpdate(t)
            }), k(this, Re).notify({
                mutation: this,
                type: "updated",
                action: t
            })
        })
    }, Sp);

function Aw() {
    return {
        context: void 0,
        data: void 0,
        error: null,
        failureCount: 0,
        failureReason: null,
        isPaused: !1,
        status: "idle",
        variables: void 0,
        submittedAt: 0
    }
}
var Vt, vt, ia, Ip, Tw = (Ip = class extends si {
    constructor(t = {}) {
        super();
        Z(this, Vt);
        Z(this, vt);
        Z(this, ia);
        this.config = t, U(this, Vt, new Set), U(this, vt, new Map), U(this, ia, 0)
    }
    build(t, n, o) {
        const r = new Pw({
            mutationCache: this,
            mutationId: ++ya(this, ia)._,
            options: t.defaultMutationOptions(n),
            state: o
        });
        return this.add(r), r
    }
    add(t) {
        k(this, Vt).add(t);
        const n = $a(t);
        if (typeof n == "string") {
            const o = k(this, vt).get(n);
            o ? o.push(t) : k(this, vt).set(n, [t])
        }
        this.notify({
            type: "added",
            mutation: t
        })
    }
    remove(t) {
        if (k(this, Vt).delete(t)) {
            const n = $a(t);
            if (typeof n == "string") {
                const o = k(this, vt).get(n);
                if (o)
                    if (o.length > 1) {
                        const r = o.indexOf(t);
                        r !== -1 && o.splice(r, 1)
                    } else o[0] === t && k(this, vt).delete(n)
            }
        }
        this.notify({
            type: "removed",
            mutation: t
        })
    }
    canRun(t) {
        const n = $a(t);
        if (typeof n == "string") {
            const o = k(this, vt).get(n),
                r = o == null ? void 0 : o.find(a => a.state.status === "pending");
            return !r || r === t
        } else return !0
    }
    runNext(t) {
        var o;
        const n = $a(t);
        if (typeof n == "string") {
            const r = (o = k(this, vt).get(n)) == null ? void 0 : o.find(a => a !== t && a.state.isPaused);
            return (r == null ? void 0 : r.continue()) ? ? Promise.resolve()
        } else return Promise.resolve()
    }
    clear() {
        Oe.batch(() => {
            k(this, Vt).forEach(t => {
                this.notify({
                    type: "removed",
                    mutation: t
                })
            }), k(this, Vt).clear(), k(this, vt).clear()
        })
    }
    getAll() {
        return Array.from(k(this, Vt))
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(o => op(n, o))
    }
    findAll(t = {}) {
        return this.getAll().filter(n => op(t, n))
    }
    notify(t) {
        Oe.batch(() => {
            this.listeners.forEach(n => {
                n(t)
            })
        })
    }
    resumePausedMutations() {
        const t = this.getAll().filter(n => n.state.isPaused);
        return Oe.batch(() => Promise.all(t.map(n => n.continue().catch(ht))))
    }
}, Vt = new WeakMap, vt = new WeakMap, ia = new WeakMap, Ip);

function $a(e) {
    var t;
    return (t = e.options.scope) == null ? void 0 : t.id
}

function sp(e) {
    return {
        onFetch: (t, n) => {
            var d, p, m, u, C;
            const o = t.options,
                r = (m = (p = (d = t.fetchOptions) == null ? void 0 : d.meta) == null ? void 0 : p.fetchMore) == null ? void 0 : m.direction,
                a = ((u = t.state.data) == null ? void 0 : u.pages) || [],
                s = ((C = t.state.data) == null ? void 0 : C.pageParams) || [];
            let i = {
                    pages: [],
                    pageParams: []
                },
                l = 0;
            const c = async () => {
                let v = !1;
                const y = x => {
                        Object.defineProperty(x, "signal", {
                            enumerable: !0,
                            get: () => (t.signal.aborted ? v = !0 : t.signal.addEventListener("abort", () => {
                                v = !0
                            }), t.signal)
                        })
                    },
                    h = r2(t.options, t.fetchOptions),
                    f = async (x, S, I) => {
                        if (v) return Promise.reject();
                        if (S == null && x.pages.length) return Promise.resolve(x);
                        const N = (() => {
                                const F = {
                                    client: t.client,
                                    queryKey: t.queryKey,
                                    pageParam: S,
                                    direction: I ? "backward" : "forward",
                                    meta: t.options.meta
                                };
                                return y(F), F
                            })(),
                            A = await h(N),
                            {
                                maxPages: j
                            } = t.options,
                            R = I ? vw : xw;
                        return {
                            pages: R(x.pages, A, j),
                            pageParams: R(x.pageParams, S, j)
                        }
                    };
                if (r && a.length) {
                    const x = r === "backward",
                        S = x ? Dw : ip,
                        I = {
                            pages: a,
                            pageParams: s
                        },
                        E = S(o, I);
                    i = await f(I, E, x)
                } else {
                    const x = e ? ? a.length;
                    do {
                        const S = l === 0 ? s[0] ? ? o.initialPageParam : ip(o, i);
                        if (l > 0 && S == null) break;
                        i = await f(i, S), l++
                    } while (l < x)
                }
                return i
            };
            t.options.persister ? t.fetchFn = () => {
                var v, y;
                return (y = (v = t.options).persister) == null ? void 0 : y.call(v, c, {
                    client: t.client,
                    queryKey: t.queryKey,
                    meta: t.options.meta,
                    signal: t.signal
                }, n)
            } : t.fetchFn = c
        }
    }
}

function ip(e, {
    pages: t,
    pageParams: n
}) {
    const o = t.length - 1;
    return t.length > 0 ? e.getNextPageParam(t[o], t, n[o], n) : void 0
}

function Dw(e, {
    pages: t,
    pageParams: n
}) {
    var o;
    return t.length > 0 ? (o = e.getPreviousPageParam) == null ? void 0 : o.call(e, t[0], t, n[0], n) : void 0
}
var ue, gn, yn, Yo, Go, wn, Xo, qo, Ep, Rw = (Ep = class {
        constructor(e = {}) {
            Z(this, ue);
            Z(this, gn);
            Z(this, yn);
            Z(this, Yo);
            Z(this, Go);
            Z(this, wn);
            Z(this, Xo);
            Z(this, qo);
            U(this, ue, e.queryCache || new bw), U(this, gn, e.mutationCache || new Tw), U(this, yn, e.defaultOptions || {}), U(this, Yo, new Map), U(this, Go, new Map), U(this, wn, 0)
        }
        mount() {
            ya(this, wn)._++, k(this, wn) === 1 && (U(this, Xo, a2.subscribe(async e => {
                e && (await this.resumePausedMutations(), k(this, ue).onFocus())
            })), U(this, qo, js.subscribe(async e => {
                e && (await this.resumePausedMutations(), k(this, ue).onOnline())
            })))
        }
        unmount() {
            var e, t;
            ya(this, wn)._--, k(this, wn) === 0 && ((e = k(this, Xo)) == null || e.call(this), U(this, Xo, void 0), (t = k(this, qo)) == null || t.call(this), U(this, qo, void 0))
        }
        isFetching(e) {
            return k(this, ue).findAll({ ...e,
                fetchStatus: "fetching"
            }).length
        }
        isMutating(e) {
            return k(this, gn).findAll({ ...e,
                status: "pending"
            }).length
        }
        getQueryData(e) {
            var n;
            const t = this.defaultQueryOptions({
                queryKey: e
            });
            return (n = k(this, ue).get(t.queryHash)) == null ? void 0 : n.state.data
        }
        ensureQueryData(e) {
            const t = this.defaultQueryOptions(e),
                n = k(this, ue).build(this, t),
                o = n.state.data;
            return o === void 0 ? this.fetchQuery(e) : (e.revalidateIfStale && n.isStaleByTime(ql(t.staleTime, n)) && this.prefetchQuery(t), Promise.resolve(o))
        }
        getQueriesData(e) {
            return k(this, ue).findAll(e).map(({
                queryKey: t,
                state: n
            }) => {
                const o = n.data;
                return [t, o]
            })
        }
        setQueryData(e, t, n) {
            const o = this.defaultQueryOptions({
                    queryKey: e
                }),
                r = k(this, ue).get(o.queryHash),
                a = r == null ? void 0 : r.state.data,
                s = dw(t, a);
            if (s !== void 0) return k(this, ue).build(this, o).setData(s, { ...n,
                manual: !0
            })
        }
        setQueriesData(e, t, n) {
            return Oe.batch(() => k(this, ue).findAll(e).map(({
                queryKey: o
            }) => [o, this.setQueryData(o, t, n)]))
        }
        getQueryState(e) {
            var n;
            const t = this.defaultQueryOptions({
                queryKey: e
            });
            return (n = k(this, ue).get(t.queryHash)) == null ? void 0 : n.state
        }
        removeQueries(e) {
            const t = k(this, ue);
            Oe.batch(() => {
                t.findAll(e).forEach(n => {
                    t.remove(n)
                })
            })
        }
        resetQueries(e, t) {
            const n = k(this, ue);
            return Oe.batch(() => (n.findAll(e).forEach(o => {
                o.reset()
            }), this.refetchQueries({
                type: "active",
                ...e
            }, t)))
        }
        cancelQueries(e, t = {}) {
            const n = {
                    revert: !0,
                    ...t
                },
                o = Oe.batch(() => k(this, ue).findAll(e).map(r => r.cancel(n)));
            return Promise.all(o).then(ht).catch(ht)
        }
        invalidateQueries(e, t = {}) {
            return Oe.batch(() => (k(this, ue).findAll(e).forEach(n => {
                n.invalidate()
            }), (e == null ? void 0 : e.refetchType) === "none" ? Promise.resolve() : this.refetchQueries({ ...e,
                type: (e == null ? void 0 : e.refetchType) ? ? (e == null ? void 0 : e.type) ? ? "active"
            }, t)))
        }
        refetchQueries(e, t = {}) {
            const n = { ...t,
                    cancelRefetch: t.cancelRefetch ? ? !0
                },
                o = Oe.batch(() => k(this, ue).findAll(e).filter(r => !r.isDisabled() && !r.isStatic()).map(r => {
                    let a = r.fetch(void 0, n);
                    return n.throwOnError || (a = a.catch(ht)), r.state.fetchStatus === "paused" ? Promise.resolve() : a
                }));
            return Promise.all(o).then(ht)
        }
        fetchQuery(e) {
            const t = this.defaultQueryOptions(e);
            t.retry === void 0 && (t.retry = !1);
            const n = k(this, ue).build(this, t);
            return n.isStaleByTime(ql(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data)
        }
        prefetchQuery(e) {
            return this.fetchQuery(e).then(ht).catch(ht)
        }
        fetchInfiniteQuery(e) {
            return e.behavior = sp(e.pages), this.fetchQuery(e)
        }
        prefetchInfiniteQuery(e) {
            return this.fetchInfiniteQuery(e).then(ht).catch(ht)
        }
        ensureInfiniteQueryData(e) {
            return e.behavior = sp(e.pages), this.ensureQueryData(e)
        }
        resumePausedMutations() {
            return js.isOnline() ? k(this, gn).resumePausedMutations() : Promise.resolve()
        }
        getQueryCache() {
            return k(this, ue)
        }
        getMutationCache() {
            return k(this, gn)
        }
        getDefaultOptions() {
            return k(this, yn)
        }
        setDefaultOptions(e) {
            U(this, yn, e)
        }
        setQueryDefaults(e, t) {
            k(this, Yo).set(ra(e), {
                queryKey: e,
                defaultOptions: t
            })
        }
        getQueryDefaults(e) {
            const t = [...k(this, Yo).values()],
                n = {};
            return t.forEach(o => {
                aa(e, o.queryKey) && Object.assign(n, o.defaultOptions)
            }), n
        }
        setMutationDefaults(e, t) {
            k(this, Go).set(ra(e), {
                mutationKey: e,
                defaultOptions: t
            })
        }
        getMutationDefaults(e) {
            const t = [...k(this, Go).values()],
                n = {};
            return t.forEach(o => {
                aa(e, o.mutationKey) && Object.assign(n, o.defaultOptions)
            }), n
        }
        defaultQueryOptions(e) {
            if (e._defaulted) return e;
            const t = { ...k(this, yn).queries,
                ...this.getQueryDefaults(e.queryKey),
                ...e,
                _defaulted: !0
            };
            return t.queryHash || (t.queryHash = fd(t.queryKey, t)), t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"), t.throwOnError === void 0 && (t.throwOnError = !!t.suspense), !t.networkMode && t.persister && (t.networkMode = "offlineFirst"), t.queryFn === md && (t.enabled = !1), t
        }
        defaultMutationOptions(e) {
            return e != null && e._defaulted ? e : { ...k(this, yn).mutations,
                ...(e == null ? void 0 : e.mutationKey) && this.getMutationDefaults(e.mutationKey),
                ...e,
                _defaulted: !0
            }
        }
        clear() {
            k(this, ue).clear(), k(this, gn).clear()
        }
    }, ue = new WeakMap, gn = new WeakMap, yn = new WeakMap, Yo = new WeakMap, Go = new WeakMap, wn = new WeakMap, Xo = new WeakMap, qo = new WeakMap, Ep),
    jw = w.createContext(void 0),
    Ow = ({
        client: e,
        children: t
    }) => (w.useEffect(() => (e.mount(), () => {
        e.unmount()
    }), [e]), g.jsx(jw.Provider, {
        value: e,
        children: t
    }));
/**
 * @remix-run/router v1.23.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Os() {
    return Os = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var o in n) Object.prototype.hasOwnProperty.call(n, o) && (e[o] = n[o])
        }
        return e
    }, Os.apply(this, arguments)
}
var In;
(function(e) {
    e.Pop = "POP", e.Push = "PUSH", e.Replace = "REPLACE"
})(In || (In = {}));
const lp = "popstate";

function _w(e) {
    e === void 0 && (e = {});

    function t(o, r) {
        let {
            pathname: a,
            search: s,
            hash: i
        } = o.location;
        return Jl("", {
            pathname: a,
            search: s,
            hash: i
        }, r.state && r.state.usr || null, r.state && r.state.key || "default")
    }

    function n(o, r) {
        return typeof r == "string" ? r : u2(r)
    }
    return Lw(t, n, null, e)
}

function We(e, t) {
    if (e === !1 || e === null || typeof e > "u") throw new Error(t)
}

function d2(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}

function Mw() {
    return Math.random().toString(36).substr(2, 8)
}

function cp(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}

function Jl(e, t, n, o) {
    return n === void 0 && (n = null), Os({
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: ""
    }, typeof t == "string" ? li(t) : t, {
        state: n,
        key: t && t.key || o || Mw()
    })
}

function u2(e) {
    let {
        pathname: t = "/",
        search: n = "",
        hash: o = ""
    } = e;
    return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n), o && o !== "#" && (t += o.charAt(0) === "#" ? o : "#" + o), t
}

function li(e) {
    let t = {};
    if (e) {
        let n = e.indexOf("#");
        n >= 0 && (t.hash = e.substr(n), e = e.substr(0, n));
        let o = e.indexOf("?");
        o >= 0 && (t.search = e.substr(o), e = e.substr(0, o)), e && (t.pathname = e)
    }
    return t
}

function Lw(e, t, n, o) {
    o === void 0 && (o = {});
    let {
        window: r = document.defaultView,
        v5Compat: a = !1
    } = o, s = r.history, i = In.Pop, l = null, c = d();
    c == null && (c = 0, s.replaceState(Os({}, s.state, {
        idx: c
    }), ""));

    function d() {
        return (s.state || {
            idx: null
        }).idx
    }

    function p() {
        i = In.Pop;
        let y = d(),
            h = y == null ? null : y - c;
        c = y, l && l({
            action: i,
            location: v.location,
            delta: h
        })
    }

    function m(y, h) {
        i = In.Push;
        let f = Jl(v.location, y, h);
        c = d() + 1;
        let x = cp(f, c),
            S = v.createHref(f);
        try {
            s.pushState(x, "", S)
        } catch (I) {
            if (I instanceof DOMException && I.name === "DataCloneError") throw I;
            r.location.assign(S)
        }
        a && l && l({
            action: i,
            location: v.location,
            delta: 1
        })
    }

    function u(y, h) {
        i = In.Replace;
        let f = Jl(v.location, y, h);
        c = d();
        let x = cp(f, c),
            S = v.createHref(f);
        s.replaceState(x, "", S), a && l && l({
            action: i,
            location: v.location,
            delta: 0
        })
    }

    function C(y) {
        let h = r.location.origin !== "null" ? r.location.origin : r.location.href,
            f = typeof y == "string" ? y : u2(y);
        return f = f.replace(/ $/, "%20"), We(h, "No window.location.(origin|href) available to create URL for href: " + f), new URL(f, h)
    }
    let v = {
        get action() {
            return i
        },
        get location() {
            return e(r, s)
        },
        listen(y) {
            if (l) throw new Error("A history only accepts one active listener");
            return r.addEventListener(lp, p), l = y, () => {
                r.removeEventListener(lp, p), l = null
            }
        },
        createHref(y) {
            return t(r, y)
        },
        createURL: C,
        encodeLocation(y) {
            let h = C(y);
            return {
                pathname: h.pathname,
                search: h.search,
                hash: h.hash
            }
        },
        push: m,
        replace: u,
        go(y) {
            return s.go(y)
        }
    };
    return v
}
var dp;
(function(e) {
    e.data = "data", e.deferred = "deferred", e.redirect = "redirect", e.error = "error"
})(dp || (dp = {}));

function Bw(e, t, n) {
    return n === void 0 && (n = "/"), Fw(e, t, n, !1)
}

function Fw(e, t, n, o) {
    let r = typeof t == "string" ? li(t) : t,
        a = m2(r.pathname || "/", n);
    if (a == null) return null;
    let s = p2(e);
    zw(s);
    let i = null;
    for (let l = 0; i == null && l < s.length; ++l) {
        let c = qw(a);
        i = Gw(s[l], c, o)
    }
    return i
}

function p2(e, t, n, o) {
    t === void 0 && (t = []), n === void 0 && (n = []), o === void 0 && (o = "");
    let r = (a, s, i) => {
        let l = {
            relativePath: i === void 0 ? a.path || "" : i,
            caseSensitive: a.caseSensitive === !0,
            childrenIndex: s,
            route: a
        };
        l.relativePath.startsWith("/") && (We(l.relativePath.startsWith(o), 'Absolute route path "' + l.relativePath + '" nested under path ' + ('"' + o + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."), l.relativePath = l.relativePath.slice(o.length));
        let c = Vo([o, l.relativePath]),
            d = n.concat(l);
        a.children && a.children.length > 0 && (We(a.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + c + '".')), p2(a.children, t, d, c)), !(a.path == null && !a.index) && t.push({
            path: c,
            score: Kw(c, a.index),
            routesMeta: d
        })
    };
    return e.forEach((a, s) => {
        var i;
        if (a.path === "" || !((i = a.path) != null && i.includes("?"))) r(a, s);
        else
            for (let l of f2(a.path)) r(a, s, l)
    }), t
}

function f2(e) {
    let t = e.split("/");
    if (t.length === 0) return [];
    let [n, ...o] = t, r = n.endsWith("?"), a = n.replace(/\?$/, "");
    if (o.length === 0) return r ? [a, ""] : [a];
    let s = f2(o.join("/")),
        i = [];
    return i.push(...s.map(l => l === "" ? a : [a, l].join("/"))), r && i.push(...s), i.map(l => e.startsWith("/") && l === "" ? "/" : l)
}

function zw(e) {
    e.sort((t, n) => t.score !== n.score ? n.score - t.score : Yw(t.routesMeta.map(o => o.childrenIndex), n.routesMeta.map(o => o.childrenIndex)))
}
const $w = /^:[\w-]+$/,
    Uw = 3,
    Vw = 2,
    Hw = 1,
    Ww = 10,
    Qw = -2,
    up = e => e === "*";

function Kw(e, t) {
    let n = e.split("/"),
        o = n.length;
    return n.some(up) && (o += Qw), t && (o += Vw), n.filter(r => !up(r)).reduce((r, a) => r + ($w.test(a) ? Uw : a === "" ? Hw : Ww), o)
}

function Yw(e, t) {
    return e.length === t.length && e.slice(0, -1).every((o, r) => o === t[r]) ? e[e.length - 1] - t[t.length - 1] : 0
}

function Gw(e, t, n) {
    let {
        routesMeta: o
    } = e, r = {}, a = "/", s = [];
    for (let i = 0; i < o.length; ++i) {
        let l = o[i],
            c = i === o.length - 1,
            d = a === "/" ? t : t.slice(a.length) || "/",
            p = pp({
                path: l.relativePath,
                caseSensitive: l.caseSensitive,
                end: c
            }, d),
            m = l.route;
        if (!p && c && n && !o[o.length - 1].route.index && (p = pp({
                path: l.relativePath,
                caseSensitive: l.caseSensitive,
                end: !1
            }, d)), !p) return null;
        Object.assign(r, p.params), s.push({
            params: r,
            pathname: Vo([a, p.pathname]),
            pathnameBase: Zw(Vo([a, p.pathnameBase])),
            route: m
        }), p.pathnameBase !== "/" && (a = Vo([a, p.pathnameBase]))
    }
    return s
}

function pp(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let [n, o] = Xw(e.path, e.caseSensitive, e.end), r = t.match(n);
    if (!r) return null;
    let a = r[0],
        s = a.replace(/(.)\/+$/, "$1"),
        i = r.slice(1);
    return {
        params: o.reduce((c, d, p) => {
            let {
                paramName: m,
                isOptional: u
            } = d;
            if (m === "*") {
                let v = i[p] || "";
                s = a.slice(0, a.length - v.length).replace(/(.)\/+$/, "$1")
            }
            const C = i[p];
            return u && !C ? c[m] = void 0 : c[m] = (C || "").replace(/%2F/g, "/"), c
        }, {}),
        pathname: a,
        pathnameBase: s,
        pattern: e
    }
}

function Xw(e, t, n) {
    t === void 0 && (t = !1), n === void 0 && (n = !0), d2(e === "*" || !e.endsWith("*") || e.endsWith("/*"), 'Route path "' + e + '" will be treated as if it were ' + ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'));
    let o = [],
        r = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (s, i, l) => (o.push({
            paramName: i,
            isOptional: l != null
        }), l ? "/?([^\\/]+)?" : "/([^\\/]+)"));
    return e.endsWith("*") ? (o.push({
        paramName: "*"
    }), r += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? r += "\\/*$" : e !== "" && e !== "/" && (r += "(?:(?=\\/|$))"), [new RegExp(r, t ? void 0 : "i"), o]
}

function qw(e) {
    try {
        return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
    } catch (t) {
        return d2(!1, 'The URL path "' + e + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + t + ").")), e
    }
}

function m2(e, t) {
    if (t === "/") return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length,
        o = e.charAt(n);
    return o && o !== "/" ? null : e.slice(n) || "/"
}
const Vo = e => e.join("/").replace(/\/\/+/g, "/"),
    Zw = e => e.replace(/\/+$/, "").replace(/^\/*/, "/");

function Jw(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data" in e
}
const h2 = ["post", "put", "patch", "delete"];
new Set(h2);
const eC = ["get", ...h2];
new Set(eC);
/**
 * React Router v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function _s() {
    return _s = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var o in n) Object.prototype.hasOwnProperty.call(n, o) && (e[o] = n[o])
        }
        return e
    }, _s.apply(this, arguments)
}
const tC = w.createContext(null),
    nC = w.createContext(null),
    x2 = w.createContext(null),
    ci = w.createContext(null),
    di = w.createContext({
        outlet: null,
        matches: [],
        isDataRoute: !1
    }),
    v2 = w.createContext(null);

function hd() {
    return w.useContext(ci) != null
}

function g2() {
    return hd() || We(!1), w.useContext(ci).location
}

function oC(e, t) {
    return rC(e, t)
}

function rC(e, t, n, o) {
    hd() || We(!1);
    let {
        navigator: r
    } = w.useContext(x2), {
        matches: a
    } = w.useContext(di), s = a[a.length - 1], i = s ? s.params : {};
    s && s.pathname;
    let l = s ? s.pathnameBase : "/";
    s && s.route;
    let c = g2(),
        d;
    if (t) {
        var p;
        let y = typeof t == "string" ? li(t) : t;
        l === "/" || (p = y.pathname) != null && p.startsWith(l) || We(!1), d = y
    } else d = c;
    let m = d.pathname || "/",
        u = m;
    if (l !== "/") {
        let y = l.replace(/^\//, "").split("/");
        u = "/" + m.replace(/^\//, "").split("/").slice(y.length).join("/")
    }
    let C = Bw(e, {
            pathname: u
        }),
        v = cC(C && C.map(y => Object.assign({}, y, {
            params: Object.assign({}, i, y.params),
            pathname: Vo([l, r.encodeLocation ? r.encodeLocation(y.pathname).pathname : y.pathname]),
            pathnameBase: y.pathnameBase === "/" ? l : Vo([l, r.encodeLocation ? r.encodeLocation(y.pathnameBase).pathname : y.pathnameBase])
        })), a, n, o);
    return t && v ? w.createElement(ci.Provider, {
        value: {
            location: _s({
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default"
            }, d),
            navigationType: In.Pop
        }
    }, v) : v
}

function aC() {
    let e = fC(),
        t = Jw(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e),
        n = e instanceof Error ? e.stack : null,
        r = {
            padding: "0.5rem",
            backgroundColor: "rgba(200,200,200, 0.5)"
        };
    return w.createElement(w.Fragment, null, w.createElement("h2", null, "Unexpected Application Error!"), w.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, t), n ? w.createElement("pre", {
        style: r
    }, n) : null, null)
}
const sC = w.createElement(aC, null);
class iC extends w.Component {
    constructor(t) {
        super(t), this.state = {
            location: t.location,
            revalidation: t.revalidation,
            error: t.error
        }
    }
    static getDerivedStateFromError(t) {
        return {
            error: t
        }
    }
    static getDerivedStateFromProps(t, n) {
        return n.location !== t.location || n.revalidation !== "idle" && t.revalidation === "idle" ? {
            error: t.error,
            location: t.location,
            revalidation: t.revalidation
        } : {
            error: t.error !== void 0 ? t.error : n.error,
            location: n.location,
            revalidation: t.revalidation || n.revalidation
        }
    }
    componentDidCatch(t, n) {
        console.error("React Router caught the following error during render", t, n)
    }
    render() {
        return this.state.error !== void 0 ? w.createElement(di.Provider, {
            value: this.props.routeContext
        }, w.createElement(v2.Provider, {
            value: this.state.error,
            children: this.props.component
        })) : this.props.children
    }
}

function lC(e) {
    let {
        routeContext: t,
        match: n,
        children: o
    } = e, r = w.useContext(tC);
    return r && r.static && r.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (r.staticContext._deepestRenderedBoundaryId = n.route.id), w.createElement(di.Provider, {
        value: t
    }, o)
}

function cC(e, t, n, o) {
    var r;
    if (t === void 0 && (t = []), n === void 0 && (n = null), o === void 0 && (o = null), e == null) {
        var a;
        if (!n) return null;
        if (n.errors) e = n.matches;
        else if ((a = o) != null && a.v7_partialHydration && t.length === 0 && !n.initialized && n.matches.length > 0) e = n.matches;
        else return null
    }
    let s = e,
        i = (r = n) == null ? void 0 : r.errors;
    if (i != null) {
        let d = s.findIndex(p => p.route.id && (i == null ? void 0 : i[p.route.id]) !== void 0);
        d >= 0 || We(!1), s = s.slice(0, Math.min(s.length, d + 1))
    }
    let l = !1,
        c = -1;
    if (n && o && o.v7_partialHydration)
        for (let d = 0; d < s.length; d++) {
            let p = s[d];
            if ((p.route.HydrateFallback || p.route.hydrateFallbackElement) && (c = d), p.route.id) {
                let {
                    loaderData: m,
                    errors: u
                } = n, C = p.route.loader && m[p.route.id] === void 0 && (!u || u[p.route.id] === void 0);
                if (p.route.lazy || C) {
                    l = !0, c >= 0 ? s = s.slice(0, c + 1) : s = [s[0]];
                    break
                }
            }
        }
    return s.reduceRight((d, p, m) => {
        let u, C = !1,
            v = null,
            y = null;
        n && (u = i && p.route.id ? i[p.route.id] : void 0, v = p.route.errorElement || sC, l && (c < 0 && m === 0 ? (C = !0, y = null) : c === m && (C = !0, y = p.route.hydrateFallbackElement || null)));
        let h = t.concat(s.slice(0, m + 1)),
            f = () => {
                let x;
                return u ? x = v : C ? x = y : p.route.Component ? x = w.createElement(p.route.Component, null) : p.route.element ? x = p.route.element : x = d, w.createElement(lC, {
                    match: p,
                    routeContext: {
                        outlet: d,
                        matches: h,
                        isDataRoute: n != null
                    },
                    children: x
                })
            };
        return n && (p.route.ErrorBoundary || p.route.errorElement || m === 0) ? w.createElement(iC, {
            location: n.location,
            revalidation: n.revalidation,
            component: v,
            error: u,
            children: f(),
            routeContext: {
                outlet: null,
                matches: h,
                isDataRoute: !0
            }
        }) : f()
    }, null)
}
var ec = function(e) {
    return e.UseBlocker = "useBlocker", e.UseLoaderData = "useLoaderData", e.UseActionData = "useActionData", e.UseRouteError = "useRouteError", e.UseNavigation = "useNavigation", e.UseRouteLoaderData = "useRouteLoaderData", e.UseMatches = "useMatches", e.UseRevalidator = "useRevalidator", e.UseNavigateStable = "useNavigate", e.UseRouteId = "useRouteId", e
}(ec || {});

function dC(e) {
    let t = w.useContext(nC);
    return t || We(!1), t
}

function uC(e) {
    let t = w.useContext(di);
    return t || We(!1), t
}

function pC(e) {
    let t = uC(),
        n = t.matches[t.matches.length - 1];
    return n.route.id || We(!1), n.route.id
}

function fC() {
    var e;
    let t = w.useContext(v2),
        n = dC(ec.UseRouteError),
        o = pC(ec.UseRouteError);
    return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[o]
}

function mC(e, t) {
    e == null || e.v7_startTransition, e == null || e.v7_relativeSplatPath
}

function tc(e) {
    We(!1)
}

function hC(e) {
    let {
        basename: t = "/",
        children: n = null,
        location: o,
        navigationType: r = In.Pop,
        navigator: a,
        static: s = !1,
        future: i
    } = e;
    hd() && We(!1);
    let l = t.replace(/^\/*/, "/"),
        c = w.useMemo(() => ({
            basename: l,
            navigator: a,
            static: s,
            future: _s({
                v7_relativeSplatPath: !1
            }, i)
        }), [l, i, a, s]);
    typeof o == "string" && (o = li(o));
    let {
        pathname: d = "/",
        search: p = "",
        hash: m = "",
        state: u = null,
        key: C = "default"
    } = o, v = w.useMemo(() => {
        let y = m2(d, l);
        return y == null ? null : {
            location: {
                pathname: y,
                search: p,
                hash: m,
                state: u,
                key: C
            },
            navigationType: r
        }
    }, [l, d, p, m, u, C, r]);
    return v == null ? null : w.createElement(x2.Provider, {
        value: c
    }, w.createElement(ci.Provider, {
        children: n,
        value: v
    }))
}

function xC(e) {
    let {
        children: t,
        location: n
    } = e;
    return oC(nc(t), n)
}
new Promise(() => {});

function nc(e, t) {
    t === void 0 && (t = []);
    let n = [];
    return w.Children.forEach(e, (o, r) => {
        if (!w.isValidElement(o)) return;
        let a = [...t, r];
        if (o.type === w.Fragment) {
            n.push.apply(n, nc(o.props.children, a));
            return
        }
        o.type !== tc && We(!1), !o.props.index || !o.props.children || We(!1);
        let s = {
            id: o.props.id || a.join("-"),
            caseSensitive: o.props.caseSensitive,
            element: o.props.element,
            Component: o.props.Component,
            index: o.props.index,
            path: o.props.path,
            loader: o.props.loader,
            action: o.props.action,
            errorElement: o.props.errorElement,
            ErrorBoundary: o.props.ErrorBoundary,
            hasErrorBoundary: o.props.ErrorBoundary != null || o.props.errorElement != null,
            shouldRevalidate: o.props.shouldRevalidate,
            handle: o.props.handle,
            lazy: o.props.lazy
        };
        o.props.children && (s.children = nc(o.props.children, a)), n.push(s)
    }), n
}
/**
 * React Router DOM v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
const vC = "6";
try {
    window.__reactRouterVersion = vC
} catch {}
const gC = "startTransition",
    fp = Mp[gC];

function yC(e) {
    let {
        basename: t,
        children: n,
        future: o,
        window: r
    } = e, a = w.useRef();
    a.current == null && (a.current = _w({
        window: r,
        v5Compat: !0
    }));
    let s = a.current,
        [i, l] = w.useState({
            action: s.action,
            location: s.location
        }),
        {
            v7_startTransition: c
        } = o || {},
        d = w.useCallback(p => {
            c && fp ? fp(() => l(p)) : l(p)
        }, [l, c]);
    return w.useLayoutEffect(() => s.listen(d), [s, d]), w.useEffect(() => mC(o), [o]), w.createElement(hC, {
        basename: t,
        children: n,
        location: i.location,
        navigationType: i.action,
        navigator: s,
        future: o
    })
}
var mp;
(function(e) {
    e.UseScrollRestoration = "useScrollRestoration", e.UseSubmit = "useSubmit", e.UseSubmitFetcher = "useSubmitFetcher", e.UseFetcher = "useFetcher", e.useViewTransitionState = "useViewTransitionState"
})(mp || (mp = {}));
var hp;
(function(e) {
    e.UseFetcher = "useFetcher", e.UseFetchers = "useFetchers", e.UseScrollRestoration = "useScrollRestoration"
})(hp || (hp = {}));
const wC = nd("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
        variants: {
            variant: {
                default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-soft transition-smooth",
                destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
                secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-soft transition-smooth",
                ghost: "hover:bg-accent hover:text-accent-foreground",
                link: "text-primary underline-offset-4 hover:underline",
                hero: "gradient-primary text-white border-0 shadow-glow hover:shadow-soft hover:scale-105 transition-all duration-300 font-semibold",
                accent: "bg-accent text-accent-foreground hover:bg-accent/90 shadow-soft transition-smooth font-semibold",
                success: "bg-success text-success-foreground hover:bg-success/90 shadow-soft transition-smooth"
            },
            size: {
                default: "h-10 px-4 py-2",
                sm: "h-9 rounded-md px-3",
                lg: "h-11 rounded-md px-8",
                icon: "h-10 w-10"
            }
        },
        defaultVariants: {
            variant: "default",
            size: "default"
        }
    }),
    un = w.forwardRef(({
        className: e,
        variant: t,
        size: n,
        asChild: o = !1,
        ...r
    }, a) => {
        const s = o ? ig : "button";
        return g.jsx(s, {
            "data-lov-id": "src/components/ui/button.tsx:45:11",
            "data-lov-name": "Comp",
            "data-component-path": "src/components/ui/button.tsx",
            "data-component-line": "45",
            "data-component-file": "button.tsx",
            "data-component-name": "Comp",
            "data-component-content": "%7B%7D",
            className: Be(wC({
                variant: t,
                size: n,
                className: e
            })),
            ref: a,
            ...r
        })
    });
un.displayName = "Button";
const Qn = w.forwardRef(({
    className: e,
    ...t
}, n) => g.jsx("div", {
    "data-lov-id": "src/components/ui/card.tsx:6:2",
    "data-lov-name": "div",
    "data-component-path": "src/components/ui/card.tsx",
    "data-component-line": "6",
    "data-component-file": "card.tsx",
    "data-component-name": "div",
    "data-component-content": "%7B%7D",
    ref: n,
    className: Be("rounded-lg border bg-card text-card-foreground shadow-sm", e),
    ...t
}));
Qn.displayName = "Card";
const Kn = w.forwardRef(({
    className: e,
    ...t
}, n) => g.jsx("div", {
    "data-lov-id": "src/components/ui/card.tsx:12:4",
    "data-lov-name": "div",
    "data-component-path": "src/components/ui/card.tsx",
    "data-component-line": "12",
    "data-component-file": "card.tsx",
    "data-component-name": "div",
    "data-component-content": "%7B%7D",
    ref: n,
    className: Be("flex flex-col space-y-1.5 p-6", e),
    ...t
}));
Kn.displayName = "CardHeader";
const Yn = w.forwardRef(({
    className: e,
    ...t
}, n) => g.jsx("h3", {
    "data-lov-id": "src/components/ui/card.tsx:19:4",
    "data-lov-name": "h3",
    "data-component-path": "src/components/ui/card.tsx",
    "data-component-line": "19",
    "data-component-file": "card.tsx",
    "data-component-name": "h3",
    "data-component-content": "%7B%7D",
    ref: n,
    className: Be("text-2xl font-semibold leading-none tracking-tight", e),
    ...t
}));
Yn.displayName = "CardTitle";
const Gn = w.forwardRef(({
    className: e,
    ...t
}, n) => g.jsx("p", {
    "data-lov-id": "src/components/ui/card.tsx:26:4",
    "data-lov-name": "p",
    "data-component-path": "src/components/ui/card.tsx",
    "data-component-line": "26",
    "data-component-file": "card.tsx",
    "data-component-name": "p",
    "data-component-content": "%7B%7D",
    ref: n,
    className: Be("text-sm text-muted-foreground", e),
    ...t
}));
Gn.displayName = "CardDescription";
const os = w.forwardRef(({
    className: e,
    ...t
}, n) => g.jsx("div", {
    "data-lov-id": "src/components/ui/card.tsx:32:36",
    "data-lov-name": "div",
    "data-component-path": "src/components/ui/card.tsx",
    "data-component-line": "32",
    "data-component-file": "card.tsx",
    "data-component-name": "div",
    "data-component-content": "%7B%7D",
    ref: n,
    className: Be("p-6 pt-0", e),
    ...t
}));
os.displayName = "CardContent";
const CC = w.forwardRef(({
    className: e,
    ...t
}, n) => g.jsx("div", {
    "data-lov-id": "src/components/ui/card.tsx:38:4",
    "data-lov-name": "div",
    "data-component-path": "src/components/ui/card.tsx",
    "data-component-line": "38",
    "data-component-file": "card.tsx",
    "data-component-name": "div",
    "data-component-content": "%7B%7D",
    ref: n,
    className: Be("flex items-center p-6 pt-0", e),
    ...t
}));
CC.displayName = "CardFooter";
const SC = nd("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", {
    variants: {
        variant: {
            default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
            secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
            destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
            outline: "text-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
});

function xp({
    className: e,
    variant: t,
    ...n
}) {
    return g.jsx("div", {
        "data-lov-id": "src/components/ui/badge.tsx:26:9",
        "data-lov-name": "div",
        "data-component-path": "src/components/ui/badge.tsx",
        "data-component-line": "26",
        "data-component-file": "badge.tsx",
        "data-component-name": "div",
        "data-component-content": "%7B%7D",
        className: Be(SC({
            variant: t
        }), e),
        ...n
    })
}
const IC = "/assets/hero-signs-B59Lv9xm.jpg",
    EC = "/assets/birthday-sign-example-rjk_3JbO.jpg",
    NC = "/assets/wedding-sign-example-D5X1-yyi.jpg",
    kC = "/assets/menu-sign-example-D_IDmQp4.jpg",
    bC = () => g.jsxs("div", {
        "data-lov-id": "src/pages/Index.tsx:12:4",
        "data-lov-name": "div",
        "data-component-path": "src/pages/Index.tsx",
        "data-component-line": "12",
        "data-component-file": "Index.tsx",
        "data-component-name": "div",
        "data-component-content": "%7B%22className%22%3A%22min-h-screen%20bg-background%22%7D",
        className: "min-h-screen bg-background",
        children: [g.jsxs("section", {
            "data-lov-id": "src/pages/Index.tsx:14:6",
            "data-lov-name": "section",
            "data-component-path": "src/pages/Index.tsx",
            "data-component-line": "14",
            "data-component-file": "Index.tsx",
            "data-component-name": "section",
            "data-component-content": "%7B%22className%22%3A%22relative%20min-h-screen%20flex%20items-center%20justify-center%20overflow-hidden%22%7D",
            className: "relative min-h-screen flex items-center justify-center overflow-hidden",
            children: [g.jsx("div", {
                "data-lov-id": "src/pages/Index.tsx:15:8",
                "data-lov-name": "div",
                "data-component-path": "src/pages/Index.tsx",
                "data-component-line": "15",
                "data-component-file": "Index.tsx",
                "data-component-name": "div",
                "data-component-content": "%7B%22className%22%3A%22absolute%20inset-0%20gradient-hero%20opacity-10%22%7D",
                className: "absolute inset-0 gradient-hero opacity-10"
            }), g.jsx("div", {
                "data-lov-id": "src/pages/Index.tsx:16:8",
                "data-lov-name": "div",
                "data-component-path": "src/pages/Index.tsx",
                "data-component-line": "16",
                "data-component-file": "Index.tsx",
                "data-component-name": "div",
                "data-component-content": "%7B%22className%22%3A%22container%20mx-auto%20px-4%20py-20%20text-center%20relative%20z-10%22%7D",
                className: "container mx-auto px-4 py-20 text-center relative z-10",
                children: g.jsxs("div", {
                    "data-lov-id": "src/pages/Index.tsx:17:10",
                    "data-lov-name": "div",
                    "data-component-path": "src/pages/Index.tsx",
                    "data-component-line": "17",
                    "data-component-file": "Index.tsx",
                    "data-component-name": "div",
                    "data-component-content": "%7B%22className%22%3A%22max-w-4xl%20mx-auto%22%7D",
                    className: "max-w-4xl mx-auto",
                    children: [g.jsxs(xp, {
                        "data-lov-id": "src/pages/Index.tsx:18:12",
                        "data-lov-name": "Badge",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "18",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "Badge",
                        "data-component-content": "%7B%22text%22%3A%22AI-Powered%20Design%20Technology%22%2C%22className%22%3A%22mb-6%20text-lg%20px-4%20py-2%22%7D",
                        variant: "secondary",
                        className: "mb-6 text-lg px-4 py-2",
                        children: [g.jsx(Fu, {
                            "data-lov-id": "src/pages/Index.tsx:19:14",
                            "data-lov-name": "Sparkles",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "19",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "Sparkles",
                            "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%20mr-2%22%7D",
                            className: "w-4 h-4 mr-2"
                        }), "AI-Powered Design Technology"]
                    }), g.jsx("h1", {
                        "data-lov-id": "src/pages/Index.tsx:22:12",
                        "data-lov-name": "h1",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "22",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "h1",
                        "data-component-content": "%7B%22text%22%3A%22Custom%20Event%20Signs%20Made%20Simple%22%2C%22className%22%3A%22text-6xl%20md%3Atext-7xl%20font-bold%20mb-6%20bg-gradient-to-r%20from-primary%20via-secondary%20to-accent%20bg-clip-text%20text-transparent%22%7D",
                        className: "text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent",
                        children: "Custom Event Signs Made Simple"
                    }), g.jsx("p", {
                        "data-lov-id": "src/pages/Index.tsx:25:12",
                        "data-lov-name": "p",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "25",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "p",
                        "data-component-content": "%7B%22text%22%3A%22Create%20stunning%2C%20full-color%20event%20signage%20with%20AI.%20Just%20describe%20your%20vision%2C%20upload%20photos%2C%20and%20rent%20professional-quality%20signs%20for%20any%20occasion.%22%2C%22className%22%3A%22text-xl%20md%3Atext-2xl%20text-muted-foreground%20mb-8%20max-w-3xl%20mx-auto%20leading-relaxed%22%7D",
                        className: "text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed",
                        children: "Create stunning, full-color event signage with AI. Just describe your vision, upload photos, and rent professional-quality signs for any occasion."
                    }), g.jsxs("div", {
                        "data-lov-id": "src/pages/Index.tsx:28:12",
                        "data-lov-name": "div",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "28",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "div",
                        "data-component-content": "%7B%22className%22%3A%22flex%20flex-col%20sm%3Aflex-row%20gap-4%20justify-center%20mb-12%22%7D",
                        className: "flex flex-col sm:flex-row gap-4 justify-center mb-12",
                        children: [g.jsx(un, {
                            "data-lov-id": "src/pages/Index.tsx:29:14",
                            "data-lov-name": "Button",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "29",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "Button",
                            "data-component-content": "%7B%22text%22%3A%22Start%20Designing%20Now%22%2C%22className%22%3A%22text-lg%20px-8%20py-6%22%7D",
                            variant: "hero",
                            size: "lg",
                            className: "text-lg px-8 py-6",
                            children: "Start Designing Now"
                        }), g.jsx(un, {
                            "data-lov-id": "src/pages/Index.tsx:32:14",
                            "data-lov-name": "Button",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "32",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "Button",
                            "data-component-content": "%7B%22text%22%3A%22View%20Examples%22%2C%22className%22%3A%22text-lg%20px-8%20py-6%22%7D",
                            variant: "outline",
                            size: "lg",
                            className: "text-lg px-8 py-6",
                            children: "View Examples"
                        })]
                    }), g.jsx("div", {
                        "data-lov-id": "src/pages/Index.tsx:36:12",
                        "data-lov-name": "div",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "36",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "div",
                        "data-component-content": "%7B%22className%22%3A%22relative%20max-w-5xl%20mx-auto%22%7D",
                        className: "relative max-w-5xl mx-auto",
                        children: g.jsx("img", {
                            "data-lov-id": "src/pages/Index.tsx:37:14",
                            "data-lov-name": "img",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "37",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "img",
                            "data-component-content": "%7B%22className%22%3A%22rounded-2xl%20shadow-2xl%20w-full%20object-cover%22%7D",
                            src: IC,
                            alt: "AI-generated event signs showcase",
                            className: "rounded-2xl shadow-2xl w-full object-cover"
                        })
                    })]
                })
            })]
        }), g.jsx("section", {
            "data-lov-id": "src/pages/Index.tsx:48:6",
            "data-lov-name": "section",
            "data-component-path": "src/pages/Index.tsx",
            "data-component-line": "48",
            "data-component-file": "Index.tsx",
            "data-component-name": "section",
            "data-component-content": "%7B%22className%22%3A%22py-20%20bg-gradient-card%22%7D",
            className: "py-20 bg-gradient-card",
            children: g.jsxs("div", {
                "data-lov-id": "src/pages/Index.tsx:49:8",
                "data-lov-name": "div",
                "data-component-path": "src/pages/Index.tsx",
                "data-component-line": "49",
                "data-component-file": "Index.tsx",
                "data-component-name": "div",
                "data-component-content": "%7B%22className%22%3A%22container%20mx-auto%20px-4%22%7D",
                className: "container mx-auto px-4",
                children: [g.jsxs("div", {
                    "data-lov-id": "src/pages/Index.tsx:50:10",
                    "data-lov-name": "div",
                    "data-component-path": "src/pages/Index.tsx",
                    "data-component-line": "50",
                    "data-component-file": "Index.tsx",
                    "data-component-name": "div",
                    "data-component-content": "%7B%22className%22%3A%22text-center%20mb-16%22%7D",
                    className: "text-center mb-16",
                    children: [g.jsx("h2", {
                        "data-lov-id": "src/pages/Index.tsx:51:12",
                        "data-lov-name": "h2",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "51",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "h2",
                        "data-component-content": "%7B%22text%22%3A%22How%20It%20Works%22%2C%22className%22%3A%22text-4xl%20md%3Atext-5xl%20font-bold%20mb-6%22%7D",
                        className: "text-4xl md:text-5xl font-bold mb-6",
                        children: "How It Works"
                    }), g.jsx("p", {
                        "data-lov-id": "src/pages/Index.tsx:52:12",
                        "data-lov-name": "p",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "52",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "p",
                        "data-component-content": "%7B%22text%22%3A%22From%20idea%20to%20event-ready%20signage%20in%20minutes%22%2C%22className%22%3A%22text-xl%20text-muted-foreground%20max-w-2xl%20mx-auto%22%7D",
                        className: "text-xl text-muted-foreground max-w-2xl mx-auto",
                        children: "From idea to event-ready signage in minutes"
                    })]
                }), g.jsxs("div", {
                    "data-lov-id": "src/pages/Index.tsx:57:10",
                    "data-lov-name": "div",
                    "data-component-path": "src/pages/Index.tsx",
                    "data-component-line": "57",
                    "data-component-file": "Index.tsx",
                    "data-component-name": "div",
                    "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-1%20md%3Agrid-cols-4%20gap-8%20max-w-6xl%20mx-auto%22%7D",
                    className: "grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto",
                    children: [g.jsxs("div", {
                        "data-lov-id": "src/pages/Index.tsx:58:12",
                        "data-lov-name": "div",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "58",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "div",
                        "data-component-content": "%7B%22className%22%3A%22text-center%22%7D",
                        className: "text-center",
                        children: [g.jsx("div", {
                            "data-lov-id": "src/pages/Index.tsx:59:14",
                            "data-lov-name": "div",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "59",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "div",
                            "data-component-content": "%7B%22className%22%3A%22gradient-primary%20w-16%20h-16%20rounded-full%20flex%20items-center%20justify-center%20mx-auto%20mb-4%20shadow-glow%22%7D",
                            className: "gradient-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow",
                            children: g.jsx(Fu, {
                                "data-lov-id": "src/pages/Index.tsx:60:16",
                                "data-lov-name": "Sparkles",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "60",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "Sparkles",
                                "data-component-content": "%7B%22className%22%3A%22w-8%20h-8%20text-white%22%7D",
                                className: "w-8 h-8 text-white"
                            })
                        }), g.jsx("h3", {
                            "data-lov-id": "src/pages/Index.tsx:62:14",
                            "data-lov-name": "h3",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "62",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "h3",
                            "data-component-content": "%7B%22text%22%3A%221.%20Describe%20Your%20Vision%22%2C%22className%22%3A%22text-xl%20font-semibold%20mb-3%22%7D",
                            className: "text-xl font-semibold mb-3",
                            children: "1. Describe Your Vision"
                        }), g.jsx("p", {
                            "data-lov-id": "src/pages/Index.tsx:63:14",
                            "data-lov-name": "p",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "63",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "p",
                            "data-component-content": "%7B%22text%22%3A%22Tell%20our%20AI%20about%20your%20event%20-%20colors%2C%20theme%2C%20message%2C%20and%20style%20preferences.%22%2C%22className%22%3A%22text-muted-foreground%22%7D",
                            className: "text-muted-foreground",
                            children: "Tell our AI about your event - colors, theme, message, and style preferences."
                        })]
                    }), g.jsxs("div", {
                        "data-lov-id": "src/pages/Index.tsx:66:12",
                        "data-lov-name": "div",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "66",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "div",
                        "data-component-content": "%7B%22className%22%3A%22text-center%22%7D",
                        className: "text-center",
                        children: [g.jsx("div", {
                            "data-lov-id": "src/pages/Index.tsx:67:14",
                            "data-lov-name": "div",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "67",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "div",
                            "data-component-content": "%7B%22className%22%3A%22bg-secondary%20w-16%20h-16%20rounded-full%20flex%20items-center%20justify-center%20mx-auto%20mb-4%20shadow-soft%22%7D",
                            className: "bg-secondary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-soft",
                            children: g.jsx(s0, {
                                "data-lov-id": "src/pages/Index.tsx:68:16",
                                "data-lov-name": "Upload",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "68",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "Upload",
                                "data-component-content": "%7B%22className%22%3A%22w-8%20h-8%20text-secondary-foreground%22%7D",
                                className: "w-8 h-8 text-secondary-foreground"
                            })
                        }), g.jsx("h3", {
                            "data-lov-id": "src/pages/Index.tsx:70:14",
                            "data-lov-name": "h3",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "70",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "h3",
                            "data-component-content": "%7B%22text%22%3A%222.%20Upload%20Photos%22%2C%22className%22%3A%22text-xl%20font-semibold%20mb-3%22%7D",
                            className: "text-xl font-semibold mb-3",
                            children: "2. Upload Photos"
                        }), g.jsx("p", {
                            "data-lov-id": "src/pages/Index.tsx:71:14",
                            "data-lov-name": "p",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "71",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "p",
                            "data-component-content": "%7B%22text%22%3A%22Add%20personal%20photos%2C%20logos%2C%20or%20images%20to%20make%20your%20sign%20truly%20unique.%22%2C%22className%22%3A%22text-muted-foreground%22%7D",
                            className: "text-muted-foreground",
                            children: "Add personal photos, logos, or images to make your sign truly unique."
                        })]
                    }), g.jsxs("div", {
                        "data-lov-id": "src/pages/Index.tsx:74:12",
                        "data-lov-name": "div",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "74",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "div",
                        "data-component-content": "%7B%22className%22%3A%22text-center%22%7D",
                        className: "text-center",
                        children: [g.jsx("div", {
                            "data-lov-id": "src/pages/Index.tsx:75:14",
                            "data-lov-name": "div",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "75",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "div",
                            "data-component-content": "%7B%22className%22%3A%22bg-accent%20w-16%20h-16%20rounded-full%20flex%20items-center%20justify-center%20mx-auto%20mb-4%20shadow-soft%22%7D",
                            className: "bg-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-soft",
                            children: g.jsx(o0, {
                                "data-lov-id": "src/pages/Index.tsx:76:16",
                                "data-lov-name": "CreditCard",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "76",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "CreditCard",
                                "data-component-content": "%7B%22className%22%3A%22w-8%20h-8%20text-accent-foreground%22%7D",
                                className: "w-8 h-8 text-accent-foreground"
                            })
                        }), g.jsx("h3", {
                            "data-lov-id": "src/pages/Index.tsx:78:14",
                            "data-lov-name": "h3",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "78",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "h3",
                            "data-component-content": "%7B%22text%22%3A%223.%20Pay%20%26%20Unlock%22%2C%22className%22%3A%22text-xl%20font-semibold%20mb-3%22%7D",
                            className: "text-xl font-semibold mb-3",
                            children: "3. Pay & Unlock"
                        }), g.jsx("p", {
                            "data-lov-id": "src/pages/Index.tsx:79:14",
                            "data-lov-name": "p",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "79",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "p",
                            "data-component-content": "%7B%22text%22%3A%22Secure%20payment%20unlocks%20your%20high-resolution%20design%20and%20confirms%20your%20rental.%22%2C%22className%22%3A%22text-muted-foreground%22%7D",
                            className: "text-muted-foreground",
                            children: "Secure payment unlocks your high-resolution design and confirms your rental."
                        })]
                    }), g.jsxs("div", {
                        "data-lov-id": "src/pages/Index.tsx:82:12",
                        "data-lov-name": "div",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "82",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "div",
                        "data-component-content": "%7B%22className%22%3A%22text-center%22%7D",
                        className: "text-center",
                        children: [g.jsx("div", {
                            "data-lov-id": "src/pages/Index.tsx:83:14",
                            "data-lov-name": "div",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "83",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "div",
                            "data-component-content": "%7B%22className%22%3A%22bg-success%20w-16%20h-16%20rounded-full%20flex%20items-center%20justify-center%20mx-auto%20mb-4%20shadow-soft%22%7D",
                            className: "bg-success w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-soft",
                            children: g.jsx(a0, {
                                "data-lov-id": "src/pages/Index.tsx:84:16",
                                "data-lov-name": "Truck",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "84",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "Truck",
                                "data-component-content": "%7B%22className%22%3A%22w-8%20h-8%20text-success-foreground%22%7D",
                                className: "w-8 h-8 text-success-foreground"
                            })
                        }), g.jsx("h3", {
                            "data-lov-id": "src/pages/Index.tsx:86:14",
                            "data-lov-name": "h3",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "86",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "h3",
                            "data-component-content": "%7B%22text%22%3A%224.%20Delivery%20%26%20Pickup%22%2C%22className%22%3A%22text-xl%20font-semibold%20mb-3%22%7D",
                            className: "text-xl font-semibold mb-3",
                            children: "4. Delivery & Pickup"
                        }), g.jsx("p", {
                            "data-lov-id": "src/pages/Index.tsx:87:14",
                            "data-lov-name": "p",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "87",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "p",
                            "data-component-content": "%7B%22text%22%3A%22Professional%20printing%2C%20delivery%20for%20your%20event%2C%20and%20pickup%20when%20you're%20done.%22%2C%22className%22%3A%22text-muted-foreground%22%7D",
                            className: "text-muted-foreground",
                            children: "Professional printing, delivery for your event, and pickup when you're done."
                        })]
                    })]
                })]
            })
        }), g.jsx("section", {
            "data-lov-id": "src/pages/Index.tsx:94:6",
            "data-lov-name": "section",
            "data-component-path": "src/pages/Index.tsx",
            "data-component-line": "94",
            "data-component-file": "Index.tsx",
            "data-component-name": "section",
            "data-component-content": "%7B%22className%22%3A%22py-20%22%7D",
            className: "py-20",
            children: g.jsxs("div", {
                "data-lov-id": "src/pages/Index.tsx:95:8",
                "data-lov-name": "div",
                "data-component-path": "src/pages/Index.tsx",
                "data-component-line": "95",
                "data-component-file": "Index.tsx",
                "data-component-name": "div",
                "data-component-content": "%7B%22className%22%3A%22container%20mx-auto%20px-4%22%7D",
                className: "container mx-auto px-4",
                children: [g.jsxs("div", {
                    "data-lov-id": "src/pages/Index.tsx:96:10",
                    "data-lov-name": "div",
                    "data-component-path": "src/pages/Index.tsx",
                    "data-component-line": "96",
                    "data-component-file": "Index.tsx",
                    "data-component-name": "div",
                    "data-component-content": "%7B%22className%22%3A%22text-center%20mb-16%22%7D",
                    className: "text-center mb-16",
                    children: [g.jsx("h2", {
                        "data-lov-id": "src/pages/Index.tsx:97:12",
                        "data-lov-name": "h2",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "97",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "h2",
                        "data-component-content": "%7B%22text%22%3A%22Perfect%20For%20Every%20Occasion%22%2C%22className%22%3A%22text-4xl%20md%3Atext-5xl%20font-bold%20mb-6%22%7D",
                        className: "text-4xl md:text-5xl font-bold mb-6",
                        children: "Perfect For Every Occasion"
                    }), g.jsx("p", {
                        "data-lov-id": "src/pages/Index.tsx:98:12",
                        "data-lov-name": "p",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "98",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "p",
                        "data-component-content": "%7B%22text%22%3A%22From%20intimate%20celebrations%20to%20commercial%20needs%22%2C%22className%22%3A%22text-xl%20text-muted-foreground%20max-w-2xl%20mx-auto%22%7D",
                        className: "text-xl text-muted-foreground max-w-2xl mx-auto",
                        children: "From intimate celebrations to commercial needs"
                    })]
                }), g.jsxs("div", {
                    "data-lov-id": "src/pages/Index.tsx:103:10",
                    "data-lov-name": "div",
                    "data-component-path": "src/pages/Index.tsx",
                    "data-component-line": "103",
                    "data-component-file": "Index.tsx",
                    "data-component-name": "div",
                    "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-1%20md%3Agrid-cols-3%20gap-8%20max-w-6xl%20mx-auto%22%7D",
                    className: "grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto",
                    children: [g.jsxs(Qn, {
                        "data-lov-id": "src/pages/Index.tsx:104:12",
                        "data-lov-name": "Card",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "104",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "Card",
                        "data-component-content": "%7B%22className%22%3A%22shadow-soft%20hover%3Ashadow-glow%20transition-all%20duration-300%20overflow-hidden%22%7D",
                        className: "shadow-soft hover:shadow-glow transition-all duration-300 overflow-hidden",
                        children: [g.jsx("div", {
                            "data-lov-id": "src/pages/Index.tsx:105:14",
                            "data-lov-name": "div",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "105",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "div",
                            "data-component-content": "%7B%22className%22%3A%22aspect-video%20relative%20overflow-hidden%22%7D",
                            className: "aspect-video relative overflow-hidden",
                            children: g.jsx("img", {
                                "data-lov-id": "src/pages/Index.tsx:106:16",
                                "data-lov-name": "img",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "106",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "img",
                                "data-component-content": "%7B%22className%22%3A%22w-full%20h-full%20object-cover%22%7D",
                                src: EC,
                                alt: "Birthday party sign example",
                                className: "w-full h-full object-cover"
                            })
                        }), g.jsxs(Kn, {
                            "data-lov-id": "src/pages/Index.tsx:112:14",
                            "data-lov-name": "CardHeader",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "112",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "CardHeader",
                            "data-component-content": "%7B%7D",
                            children: [g.jsxs("div", {
                                "data-lov-id": "src/pages/Index.tsx:113:16",
                                "data-lov-name": "div",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "113",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "div",
                                "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20gap-2%20mb-2%22%7D",
                                className: "flex items-center gap-2 mb-2",
                                children: [g.jsx(n0, {
                                    "data-lov-id": "src/pages/Index.tsx:114:18",
                                    "data-lov-name": "Calendar",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "114",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "Calendar",
                                    "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20text-primary%22%7D",
                                    className: "w-5 h-5 text-primary"
                                }), g.jsx(Yn, {
                                    "data-lov-id": "src/pages/Index.tsx:115:18",
                                    "data-lov-name": "CardTitle",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "115",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "CardTitle",
                                    "data-component-content": "%7B%22text%22%3A%22Celebrations%22%2C%22className%22%3A%22text-xl%22%7D",
                                    className: "text-xl",
                                    children: "Celebrations"
                                })]
                            }), g.jsx(Gn, {
                                "data-lov-id": "src/pages/Index.tsx:117:16",
                                "data-lov-name": "CardDescription",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "117",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "CardDescription",
                                "data-component-content": "%7B%22text%22%3A%22Birthdays%2C%20weddings%2C%20anniversaries%2C%20graduations%2C%20baby%20showers%2C%20and%20more%22%7D",
                                children: "Birthdays, weddings, anniversaries, graduations, baby showers, and more"
                            })]
                        })]
                    }), g.jsxs(Qn, {
                        "data-lov-id": "src/pages/Index.tsx:123:12",
                        "data-lov-name": "Card",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "123",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "Card",
                        "data-component-content": "%7B%22className%22%3A%22shadow-soft%20hover%3Ashadow-glow%20transition-all%20duration-300%20overflow-hidden%22%7D",
                        className: "shadow-soft hover:shadow-glow transition-all duration-300 overflow-hidden",
                        children: [g.jsx("div", {
                            "data-lov-id": "src/pages/Index.tsx:124:14",
                            "data-lov-name": "div",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "124",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "div",
                            "data-component-content": "%7B%22className%22%3A%22aspect-video%20relative%20overflow-hidden%22%7D",
                            className: "aspect-video relative overflow-hidden",
                            children: g.jsx("img", {
                                "data-lov-id": "src/pages/Index.tsx:125:16",
                                "data-lov-name": "img",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "125",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "img",
                                "data-component-content": "%7B%22className%22%3A%22w-full%20h-full%20object-cover%22%7D",
                                src: NC,
                                alt: "Wedding welcome sign example",
                                className: "w-full h-full object-cover"
                            })
                        }), g.jsxs(Kn, {
                            "data-lov-id": "src/pages/Index.tsx:131:14",
                            "data-lov-name": "CardHeader",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "131",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "CardHeader",
                            "data-component-content": "%7B%7D",
                            children: [g.jsxs("div", {
                                "data-lov-id": "src/pages/Index.tsx:132:16",
                                "data-lov-name": "div",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "132",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "div",
                                "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20gap-2%20mb-2%22%7D",
                                className: "flex items-center gap-2 mb-2",
                                children: [g.jsx(i0, {
                                    "data-lov-id": "src/pages/Index.tsx:133:18",
                                    "data-lov-name": "Users",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "133",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "Users",
                                    "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20text-secondary%22%7D",
                                    className: "w-5 h-5 text-secondary"
                                }), g.jsx(Yn, {
                                    "data-lov-id": "src/pages/Index.tsx:134:18",
                                    "data-lov-name": "CardTitle",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "134",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "CardTitle",
                                    "data-component-content": "%7B%22text%22%3A%22Events%20%26%20Venues%22%2C%22className%22%3A%22text-xl%22%7D",
                                    className: "text-xl",
                                    children: "Events & Venues"
                                })]
                            }), g.jsx(Gn, {
                                "data-lov-id": "src/pages/Index.tsx:136:16",
                                "data-lov-name": "CardDescription",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "136",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "CardDescription",
                                "data-component-content": "%7B%22text%22%3A%22Trade%20shows%2C%20grand%20openings%2C%20corporate%20events%2C%20and%20venue%20branding%22%7D",
                                children: "Trade shows, grand openings, corporate events, and venue branding"
                            })]
                        })]
                    }), g.jsxs(Qn, {
                        "data-lov-id": "src/pages/Index.tsx:142:12",
                        "data-lov-name": "Card",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "142",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "Card",
                        "data-component-content": "%7B%22className%22%3A%22shadow-soft%20hover%3Ashadow-glow%20transition-all%20duration-300%20overflow-hidden%22%7D",
                        className: "shadow-soft hover:shadow-glow transition-all duration-300 overflow-hidden",
                        children: [g.jsx("div", {
                            "data-lov-id": "src/pages/Index.tsx:143:14",
                            "data-lov-name": "div",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "143",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "div",
                            "data-component-content": "%7B%22className%22%3A%22aspect-video%20relative%20overflow-hidden%22%7D",
                            className: "aspect-video relative overflow-hidden",
                            children: g.jsx("img", {
                                "data-lov-id": "src/pages/Index.tsx:144:16",
                                "data-lov-name": "img",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "144",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "img",
                                "data-component-content": "%7B%22className%22%3A%22w-full%20h-full%20object-cover%22%7D",
                                src: kC,
                                alt: "Food menu sign example",
                                className: "w-full h-full object-cover"
                            })
                        }), g.jsxs(Kn, {
                            "data-lov-id": "src/pages/Index.tsx:150:14",
                            "data-lov-name": "CardHeader",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "150",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "CardHeader",
                            "data-component-content": "%7B%7D",
                            children: [g.jsxs("div", {
                                "data-lov-id": "src/pages/Index.tsx:151:16",
                                "data-lov-name": "div",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "151",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "div",
                                "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20gap-2%20mb-2%22%7D",
                                className: "flex items-center gap-2 mb-2",
                                children: [g.jsx(l0, {
                                    "data-lov-id": "src/pages/Index.tsx:152:18",
                                    "data-lov-name": "Utensils",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "152",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "Utensils",
                                    "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20text-accent%22%7D",
                                    className: "w-5 h-5 text-accent"
                                }), g.jsx(Yn, {
                                    "data-lov-id": "src/pages/Index.tsx:153:18",
                                    "data-lov-name": "CardTitle",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "153",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "CardTitle",
                                    "data-component-content": "%7B%22text%22%3A%22Food%20%26%20Restaurants%22%2C%22className%22%3A%22text-xl%22%7D",
                                    className: "text-xl",
                                    children: "Food & Restaurants"
                                })]
                            }), g.jsx(Gn, {
                                "data-lov-id": "src/pages/Index.tsx:155:16",
                                "data-lov-name": "CardDescription",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "155",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "CardDescription",
                                "data-component-content": "%7B%22text%22%3A%22Food%20truck%20menus%2C%20restaurant%20specials%2C%20venue%20dining%2C%20and%20promotional%20signage%22%7D",
                                children: "Food truck menus, restaurant specials, venue dining, and promotional signage"
                            })]
                        })]
                    })]
                })]
            })
        }), g.jsx("section", {
            "data-lov-id": "src/pages/Index.tsx:165:6",
            "data-lov-name": "section",
            "data-component-path": "src/pages/Index.tsx",
            "data-component-line": "165",
            "data-component-file": "Index.tsx",
            "data-component-name": "section",
            "data-component-content": "%7B%22className%22%3A%22py-20%20bg-gradient-card%22%7D",
            className: "py-20 bg-gradient-card",
            children: g.jsxs("div", {
                "data-lov-id": "src/pages/Index.tsx:166:8",
                "data-lov-name": "div",
                "data-component-path": "src/pages/Index.tsx",
                "data-component-line": "166",
                "data-component-file": "Index.tsx",
                "data-component-name": "div",
                "data-component-content": "%7B%22className%22%3A%22container%20mx-auto%20px-4%22%7D",
                className: "container mx-auto px-4",
                children: [g.jsxs("div", {
                    "data-lov-id": "src/pages/Index.tsx:167:10",
                    "data-lov-name": "div",
                    "data-component-path": "src/pages/Index.tsx",
                    "data-component-line": "167",
                    "data-component-file": "Index.tsx",
                    "data-component-name": "div",
                    "data-component-content": "%7B%22className%22%3A%22text-center%20mb-16%22%7D",
                    className: "text-center mb-16",
                    children: [g.jsx("h2", {
                        "data-lov-id": "src/pages/Index.tsx:168:12",
                        "data-lov-name": "h2",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "168",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "h2",
                        "data-component-content": "%7B%22text%22%3A%22Choose%20Your%20Size%22%2C%22className%22%3A%22text-4xl%20md%3Atext-5xl%20font-bold%20mb-6%22%7D",
                        className: "text-4xl md:text-5xl font-bold mb-6",
                        children: "Choose Your Size"
                    }), g.jsx("p", {
                        "data-lov-id": "src/pages/Index.tsx:169:12",
                        "data-lov-name": "p",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "169",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "p",
                        "data-component-content": "%7B%22text%22%3A%22Professional%20quality%20signs%20for%20any%20space%20or%20budget%22%2C%22className%22%3A%22text-xl%20text-muted-foreground%20max-w-2xl%20mx-auto%22%7D",
                        className: "text-xl text-muted-foreground max-w-2xl mx-auto",
                        children: "Professional quality signs for any space or budget"
                    })]
                }), g.jsxs("div", {
                    "data-lov-id": "src/pages/Index.tsx:174:10",
                    "data-lov-name": "div",
                    "data-component-path": "src/pages/Index.tsx",
                    "data-component-line": "174",
                    "data-component-file": "Index.tsx",
                    "data-component-name": "div",
                    "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-1%20md%3Agrid-cols-3%20gap-8%20max-w-5xl%20mx-auto%22%7D",
                    className: "grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto",
                    children: [g.jsxs(Qn, {
                        "data-lov-id": "src/pages/Index.tsx:175:12",
                        "data-lov-name": "Card",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "175",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "Card",
                        "data-component-content": "%7B%22className%22%3A%22shadow-soft%20hover%3Ashadow-glow%20transition-all%20duration-300%20text-center%20p-8%22%7D",
                        className: "shadow-soft hover:shadow-glow transition-all duration-300 text-center p-8",
                        children: [g.jsxs(Kn, {
                            "data-lov-id": "src/pages/Index.tsx:176:14",
                            "data-lov-name": "CardHeader",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "176",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "CardHeader",
                            "data-component-content": "%7B%7D",
                            children: [g.jsx(Yn, {
                                "data-lov-id": "src/pages/Index.tsx:177:16",
                                "data-lov-name": "CardTitle",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "177",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "CardTitle",
                                "data-component-content": "%7B%22text%22%3A%22Standard%22%2C%22className%22%3A%22text-2xl%20font-bold%22%7D",
                                className: "text-2xl font-bold",
                                children: "Standard"
                            }), g.jsx(Gn, {
                                "data-lov-id": "src/pages/Index.tsx:178:16",
                                "data-lov-name": "CardDescription",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "178",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "CardDescription",
                                "data-component-content": "%7B%22text%22%3A%2218%5C%22%20x%2024%5C%22%22%2C%22className%22%3A%22text-lg%22%7D",
                                className: "text-lg",
                                children: '18" x 24"'
                            }), g.jsxs("div", {
                                "data-lov-id": "src/pages/Index.tsx:179:16",
                                "data-lov-name": "div",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "179",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "div",
                                "data-component-content": "%7B%22className%22%3A%22mt-4%22%7D",
                                className: "mt-4",
                                children: [g.jsx("span", {
                                    "data-lov-id": "src/pages/Index.tsx:180:18",
                                    "data-lov-name": "span",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "180",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "span",
                                    "data-component-content": "%7B%22text%22%3A%22%2425%22%2C%22className%22%3A%22text-4xl%20font-bold%22%7D",
                                    className: "text-4xl font-bold",
                                    children: "$25"
                                }), g.jsx("span", {
                                    "data-lov-id": "src/pages/Index.tsx:181:18",
                                    "data-lov-name": "span",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "181",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "span",
                                    "data-component-content": "%7B%22text%22%3A%22%2Frental%22%2C%22className%22%3A%22text-muted-foreground%22%7D",
                                    className: "text-muted-foreground",
                                    children: "/rental"
                                })]
                            })]
                        }), g.jsxs(os, {
                            "data-lov-id": "src/pages/Index.tsx:184:14",
                            "data-lov-name": "CardContent",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "184",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "CardContent",
                            "data-component-content": "%7B%7D",
                            children: [g.jsxs("ul", {
                                "data-lov-id": "src/pages/Index.tsx:185:16",
                                "data-lov-name": "ul",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "185",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "ul",
                                "data-component-content": "%7B%22className%22%3A%22space-y-3%20mb-6%22%7D",
                                className: "space-y-3 mb-6",
                                children: [g.jsxs("li", {
                                    "data-lov-id": "src/pages/Index.tsx:186:18",
                                    "data-lov-name": "li",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "186",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "li",
                                    "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20gap-2%22%7D",
                                    className: "flex items-center gap-2",
                                    children: [g.jsx(De, {
                                        "data-lov-id": "src/pages/Index.tsx:187:20",
                                        "data-lov-name": "CheckCircle",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "187",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "CheckCircle",
                                        "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20text-success%22%7D",
                                        className: "w-5 h-5 text-success"
                                    }), g.jsx("span", {
                                        "data-lov-id": "src/pages/Index.tsx:188:20",
                                        "data-lov-name": "span",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "188",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "span",
                                        "data-component-content": "%7B%22text%22%3A%22Perfect%20for%20tabletops%22%7D",
                                        children: "Perfect for tabletops"
                                    })]
                                }), g.jsxs("li", {
                                    "data-lov-id": "src/pages/Index.tsx:190:18",
                                    "data-lov-name": "li",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "190",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "li",
                                    "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20gap-2%22%7D",
                                    className: "flex items-center gap-2",
                                    children: [g.jsx(De, {
                                        "data-lov-id": "src/pages/Index.tsx:191:20",
                                        "data-lov-name": "CheckCircle",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "191",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "CheckCircle",
                                        "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20text-success%22%7D",
                                        className: "w-5 h-5 text-success"
                                    }), g.jsx("span", {
                                        "data-lov-id": "src/pages/Index.tsx:192:20",
                                        "data-lov-name": "span",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "192",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "span",
                                        "data-component-content": "%7B%22text%22%3A%22AI-generated%20design%22%7D",
                                        children: "AI-generated design"
                                    })]
                                }), g.jsxs("li", {
                                    "data-lov-id": "src/pages/Index.tsx:194:18",
                                    "data-lov-name": "li",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "194",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "li",
                                    "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20gap-2%22%7D",
                                    className: "flex items-center gap-2",
                                    children: [g.jsx(De, {
                                        "data-lov-id": "src/pages/Index.tsx:195:20",
                                        "data-lov-name": "CheckCircle",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "195",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "CheckCircle",
                                        "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20text-success%22%7D",
                                        className: "w-5 h-5 text-success"
                                    }), g.jsx("span", {
                                        "data-lov-id": "src/pages/Index.tsx:196:20",
                                        "data-lov-name": "span",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "196",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "span",
                                        "data-component-content": "%7B%22text%22%3A%22Photo%20uploads%20included%22%7D",
                                        children: "Photo uploads included"
                                    })]
                                }), g.jsxs("li", {
                                    "data-lov-id": "src/pages/Index.tsx:198:18",
                                    "data-lov-name": "li",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "198",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "li",
                                    "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20gap-2%22%7D",
                                    className: "flex items-center gap-2",
                                    children: [g.jsx(De, {
                                        "data-lov-id": "src/pages/Index.tsx:199:20",
                                        "data-lov-name": "CheckCircle",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "199",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "CheckCircle",
                                        "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20text-success%22%7D",
                                        className: "w-5 h-5 text-success"
                                    }), g.jsx("span", {
                                        "data-lov-id": "src/pages/Index.tsx:200:20",
                                        "data-lov-name": "span",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "200",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "span",
                                        "data-component-content": "%7B%22text%22%3A%22Professional%20printing%22%7D",
                                        children: "Professional printing"
                                    })]
                                })]
                            }), g.jsx(un, {
                                "data-lov-id": "src/pages/Index.tsx:203:16",
                                "data-lov-name": "Button",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "203",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "Button",
                                "data-component-content": "%7B%22text%22%3A%22Choose%20Standard%22%2C%22className%22%3A%22w-full%22%7D",
                                variant: "outline",
                                size: "lg",
                                className: "w-full",
                                children: "Choose Standard"
                            })]
                        })]
                    }), g.jsxs(Qn, {
                        "data-lov-id": "src/pages/Index.tsx:207:12",
                        "data-lov-name": "Card",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "207",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "Card",
                        "data-component-content": "%7B%22className%22%3A%22shadow-glow%20ring-2%20ring-primary%20transition-all%20duration-300%20text-center%20p-8%20relative%22%7D",
                        className: "shadow-glow ring-2 ring-primary transition-all duration-300 text-center p-8 relative",
                        children: [g.jsxs(xp, {
                            "data-lov-id": "src/pages/Index.tsx:208:14",
                            "data-lov-name": "Badge",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "208",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "Badge",
                            "data-component-content": "%7B%22text%22%3A%22Most%20Popular%22%2C%22className%22%3A%22absolute%20-top-3%20left-1%2F2%20transform%20-translate-x-1%2F2%20bg-primary%22%7D",
                            className: "absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary",
                            children: [g.jsx(r0, {
                                "data-lov-id": "src/pages/Index.tsx:209:16",
                                "data-lov-name": "Star",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "209",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "Star",
                                "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%20mr-1%22%7D",
                                className: "w-4 h-4 mr-1"
                            }), "Most Popular"]
                        }), g.jsxs(Kn, {
                            "data-lov-id": "src/pages/Index.tsx:212:14",
                            "data-lov-name": "CardHeader",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "212",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "CardHeader",
                            "data-component-content": "%7B%7D",
                            children: [g.jsx(Yn, {
                                "data-lov-id": "src/pages/Index.tsx:213:16",
                                "data-lov-name": "CardTitle",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "213",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "CardTitle",
                                "data-component-content": "%7B%22text%22%3A%22Large%22%2C%22className%22%3A%22text-2xl%20font-bold%22%7D",
                                className: "text-2xl font-bold",
                                children: "Large"
                            }), g.jsx(Gn, {
                                "data-lov-id": "src/pages/Index.tsx:214:16",
                                "data-lov-name": "CardDescription",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "214",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "CardDescription",
                                "data-component-content": "%7B%22text%22%3A%2224%5C%22%20x%2036%5C%22%22%2C%22className%22%3A%22text-lg%22%7D",
                                className: "text-lg",
                                children: '24" x 36"'
                            }), g.jsxs("div", {
                                "data-lov-id": "src/pages/Index.tsx:215:16",
                                "data-lov-name": "div",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "215",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "div",
                                "data-component-content": "%7B%22className%22%3A%22mt-4%22%7D",
                                className: "mt-4",
                                children: [g.jsx("span", {
                                    "data-lov-id": "src/pages/Index.tsx:216:18",
                                    "data-lov-name": "span",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "216",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "span",
                                    "data-component-content": "%7B%22text%22%3A%22%2445%22%2C%22className%22%3A%22text-4xl%20font-bold%22%7D",
                                    className: "text-4xl font-bold",
                                    children: "$45"
                                }), g.jsx("span", {
                                    "data-lov-id": "src/pages/Index.tsx:217:18",
                                    "data-lov-name": "span",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "217",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "span",
                                    "data-component-content": "%7B%22text%22%3A%22%2Frental%22%2C%22className%22%3A%22text-muted-foreground%22%7D",
                                    className: "text-muted-foreground",
                                    children: "/rental"
                                })]
                            })]
                        }), g.jsxs(os, {
                            "data-lov-id": "src/pages/Index.tsx:220:14",
                            "data-lov-name": "CardContent",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "220",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "CardContent",
                            "data-component-content": "%7B%7D",
                            children: [g.jsxs("ul", {
                                "data-lov-id": "src/pages/Index.tsx:221:16",
                                "data-lov-name": "ul",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "221",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "ul",
                                "data-component-content": "%7B%22className%22%3A%22space-y-3%20mb-6%22%7D",
                                className: "space-y-3 mb-6",
                                children: [g.jsxs("li", {
                                    "data-lov-id": "src/pages/Index.tsx:222:18",
                                    "data-lov-name": "li",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "222",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "li",
                                    "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20gap-2%22%7D",
                                    className: "flex items-center gap-2",
                                    children: [g.jsx(De, {
                                        "data-lov-id": "src/pages/Index.tsx:223:20",
                                        "data-lov-name": "CheckCircle",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "223",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "CheckCircle",
                                        "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20text-success%22%7D",
                                        className: "w-5 h-5 text-success"
                                    }), g.jsx("span", {
                                        "data-lov-id": "src/pages/Index.tsx:224:20",
                                        "data-lov-name": "span",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "224",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "span",
                                        "data-component-content": "%7B%22text%22%3A%22Great%20for%20entrances%22%7D",
                                        children: "Great for entrances"
                                    })]
                                }), g.jsxs("li", {
                                    "data-lov-id": "src/pages/Index.tsx:226:18",
                                    "data-lov-name": "li",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "226",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "li",
                                    "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20gap-2%22%7D",
                                    className: "flex items-center gap-2",
                                    children: [g.jsx(De, {
                                        "data-lov-id": "src/pages/Index.tsx:227:20",
                                        "data-lov-name": "CheckCircle",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "227",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "CheckCircle",
                                        "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20text-success%22%7D",
                                        className: "w-5 h-5 text-success"
                                    }), g.jsx("span", {
                                        "data-lov-id": "src/pages/Index.tsx:228:20",
                                        "data-lov-name": "span",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "228",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "span",
                                        "data-component-content": "%7B%22text%22%3A%22AI-generated%20design%22%7D",
                                        children: "AI-generated design"
                                    })]
                                }), g.jsxs("li", {
                                    "data-lov-id": "src/pages/Index.tsx:230:18",
                                    "data-lov-name": "li",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "230",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "li",
                                    "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20gap-2%22%7D",
                                    className: "flex items-center gap-2",
                                    children: [g.jsx(De, {
                                        "data-lov-id": "src/pages/Index.tsx:231:20",
                                        "data-lov-name": "CheckCircle",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "231",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "CheckCircle",
                                        "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20text-success%22%7D",
                                        className: "w-5 h-5 text-success"
                                    }), g.jsx("span", {
                                        "data-lov-id": "src/pages/Index.tsx:232:20",
                                        "data-lov-name": "span",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "232",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "span",
                                        "data-component-content": "%7B%22text%22%3A%22Multiple%20photo%20uploads%22%7D",
                                        children: "Multiple photo uploads"
                                    })]
                                }), g.jsxs("li", {
                                    "data-lov-id": "src/pages/Index.tsx:234:18",
                                    "data-lov-name": "li",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "234",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "li",
                                    "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20gap-2%22%7D",
                                    className: "flex items-center gap-2",
                                    children: [g.jsx(De, {
                                        "data-lov-id": "src/pages/Index.tsx:235:20",
                                        "data-lov-name": "CheckCircle",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "235",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "CheckCircle",
                                        "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20text-success%22%7D",
                                        className: "w-5 h-5 text-success"
                                    }), g.jsx("span", {
                                        "data-lov-id": "src/pages/Index.tsx:236:20",
                                        "data-lov-name": "span",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "236",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "span",
                                        "data-component-content": "%7B%22text%22%3A%22Premium%20printing%22%7D",
                                        children: "Premium printing"
                                    })]
                                }), g.jsxs("li", {
                                    "data-lov-id": "src/pages/Index.tsx:238:18",
                                    "data-lov-name": "li",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "238",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "li",
                                    "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20gap-2%22%7D",
                                    className: "flex items-center gap-2",
                                    children: [g.jsx(De, {
                                        "data-lov-id": "src/pages/Index.tsx:239:20",
                                        "data-lov-name": "CheckCircle",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "239",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "CheckCircle",
                                        "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20text-success%22%7D",
                                        className: "w-5 h-5 text-success"
                                    }), g.jsx("span", {
                                        "data-lov-id": "src/pages/Index.tsx:240:20",
                                        "data-lov-name": "span",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "240",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "span",
                                        "data-component-content": "%7B%22text%22%3A%22Free%20easel%20included%22%7D",
                                        children: "Free easel included"
                                    })]
                                })]
                            }), g.jsx(un, {
                                "data-lov-id": "src/pages/Index.tsx:243:16",
                                "data-lov-name": "Button",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "243",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "Button",
                                "data-component-content": "%7B%22text%22%3A%22Choose%20Large%22%2C%22className%22%3A%22w-full%22%7D",
                                variant: "hero",
                                size: "lg",
                                className: "w-full",
                                children: "Choose Large"
                            })]
                        })]
                    }), g.jsxs(Qn, {
                        "data-lov-id": "src/pages/Index.tsx:247:12",
                        "data-lov-name": "Card",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "247",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "Card",
                        "data-component-content": "%7B%22className%22%3A%22shadow-soft%20hover%3Ashadow-glow%20transition-all%20duration-300%20text-center%20p-8%22%7D",
                        className: "shadow-soft hover:shadow-glow transition-all duration-300 text-center p-8",
                        children: [g.jsxs(Kn, {
                            "data-lov-id": "src/pages/Index.tsx:248:14",
                            "data-lov-name": "CardHeader",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "248",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "CardHeader",
                            "data-component-content": "%7B%7D",
                            children: [g.jsx(Yn, {
                                "data-lov-id": "src/pages/Index.tsx:249:16",
                                "data-lov-name": "CardTitle",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "249",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "CardTitle",
                                "data-component-content": "%7B%22text%22%3A%22XL%20Display%22%2C%22className%22%3A%22text-2xl%20font-bold%22%7D",
                                className: "text-2xl font-bold",
                                children: "XL Display"
                            }), g.jsx(Gn, {
                                "data-lov-id": "src/pages/Index.tsx:250:16",
                                "data-lov-name": "CardDescription",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "250",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "CardDescription",
                                "data-component-content": "%7B%22text%22%3A%2236%5C%22%20x%2048%5C%22%22%2C%22className%22%3A%22text-lg%22%7D",
                                className: "text-lg",
                                children: '36" x 48"'
                            }), g.jsxs("div", {
                                "data-lov-id": "src/pages/Index.tsx:251:16",
                                "data-lov-name": "div",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "251",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "div",
                                "data-component-content": "%7B%22className%22%3A%22mt-4%22%7D",
                                className: "mt-4",
                                children: [g.jsx("span", {
                                    "data-lov-id": "src/pages/Index.tsx:252:18",
                                    "data-lov-name": "span",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "252",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "span",
                                    "data-component-content": "%7B%22text%22%3A%22%2475%22%2C%22className%22%3A%22text-4xl%20font-bold%22%7D",
                                    className: "text-4xl font-bold",
                                    children: "$75"
                                }), g.jsx("span", {
                                    "data-lov-id": "src/pages/Index.tsx:253:18",
                                    "data-lov-name": "span",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "253",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "span",
                                    "data-component-content": "%7B%22text%22%3A%22%2Frental%22%2C%22className%22%3A%22text-muted-foreground%22%7D",
                                    className: "text-muted-foreground",
                                    children: "/rental"
                                })]
                            })]
                        }), g.jsxs(os, {
                            "data-lov-id": "src/pages/Index.tsx:256:14",
                            "data-lov-name": "CardContent",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "256",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "CardContent",
                            "data-component-content": "%7B%7D",
                            children: [g.jsxs("ul", {
                                "data-lov-id": "src/pages/Index.tsx:257:16",
                                "data-lov-name": "ul",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "257",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "ul",
                                "data-component-content": "%7B%22className%22%3A%22space-y-3%20mb-6%22%7D",
                                className: "space-y-3 mb-6",
                                children: [g.jsxs("li", {
                                    "data-lov-id": "src/pages/Index.tsx:258:18",
                                    "data-lov-name": "li",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "258",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "li",
                                    "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20gap-2%22%7D",
                                    className: "flex items-center gap-2",
                                    children: [g.jsx(De, {
                                        "data-lov-id": "src/pages/Index.tsx:259:20",
                                        "data-lov-name": "CheckCircle",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "259",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "CheckCircle",
                                        "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20text-success%22%7D",
                                        className: "w-5 h-5 text-success"
                                    }), g.jsx("span", {
                                        "data-lov-id": "src/pages/Index.tsx:260:20",
                                        "data-lov-name": "span",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "260",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "span",
                                        "data-component-content": "%7B%22text%22%3A%22Maximum%20impact%22%7D",
                                        children: "Maximum impact"
                                    })]
                                }), g.jsxs("li", {
                                    "data-lov-id": "src/pages/Index.tsx:262:18",
                                    "data-lov-name": "li",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "262",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "li",
                                    "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20gap-2%22%7D",
                                    className: "flex items-center gap-2",
                                    children: [g.jsx(De, {
                                        "data-lov-id": "src/pages/Index.tsx:263:20",
                                        "data-lov-name": "CheckCircle",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "263",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "CheckCircle",
                                        "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20text-success%22%7D",
                                        className: "w-5 h-5 text-success"
                                    }), g.jsx("span", {
                                        "data-lov-id": "src/pages/Index.tsx:264:20",
                                        "data-lov-name": "span",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "264",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "span",
                                        "data-component-content": "%7B%22text%22%3A%22AI-generated%20design%22%7D",
                                        children: "AI-generated design"
                                    })]
                                }), g.jsxs("li", {
                                    "data-lov-id": "src/pages/Index.tsx:266:18",
                                    "data-lov-name": "li",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "266",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "li",
                                    "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20gap-2%22%7D",
                                    className: "flex items-center gap-2",
                                    children: [g.jsx(De, {
                                        "data-lov-id": "src/pages/Index.tsx:267:20",
                                        "data-lov-name": "CheckCircle",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "267",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "CheckCircle",
                                        "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20text-success%22%7D",
                                        className: "w-5 h-5 text-success"
                                    }), g.jsx("span", {
                                        "data-lov-id": "src/pages/Index.tsx:268:20",
                                        "data-lov-name": "span",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "268",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "span",
                                        "data-component-content": "%7B%22text%22%3A%22Unlimited%20photo%20uploads%22%7D",
                                        children: "Unlimited photo uploads"
                                    })]
                                }), g.jsxs("li", {
                                    "data-lov-id": "src/pages/Index.tsx:270:18",
                                    "data-lov-name": "li",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "270",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "li",
                                    "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20gap-2%22%7D",
                                    className: "flex items-center gap-2",
                                    children: [g.jsx(De, {
                                        "data-lov-id": "src/pages/Index.tsx:271:20",
                                        "data-lov-name": "CheckCircle",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "271",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "CheckCircle",
                                        "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20text-success%22%7D",
                                        className: "w-5 h-5 text-success"
                                    }), g.jsx("span", {
                                        "data-lov-id": "src/pages/Index.tsx:272:20",
                                        "data-lov-name": "span",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "272",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "span",
                                        "data-component-content": "%7B%22text%22%3A%22Premium%20printing%22%7D",
                                        children: "Premium printing"
                                    })]
                                }), g.jsxs("li", {
                                    "data-lov-id": "src/pages/Index.tsx:274:18",
                                    "data-lov-name": "li",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "274",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "li",
                                    "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20gap-2%22%7D",
                                    className: "flex items-center gap-2",
                                    children: [g.jsx(De, {
                                        "data-lov-id": "src/pages/Index.tsx:275:20",
                                        "data-lov-name": "CheckCircle",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "275",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "CheckCircle",
                                        "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20text-success%22%7D",
                                        className: "w-5 h-5 text-success"
                                    }), g.jsx("span", {
                                        "data-lov-id": "src/pages/Index.tsx:276:20",
                                        "data-lov-name": "span",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "276",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "span",
                                        "data-component-content": "%7B%22text%22%3A%22Professional%20easel%22%7D",
                                        children: "Professional easel"
                                    })]
                                }), g.jsxs("li", {
                                    "data-lov-id": "src/pages/Index.tsx:278:18",
                                    "data-lov-name": "li",
                                    "data-component-path": "src/pages/Index.tsx",
                                    "data-component-line": "278",
                                    "data-component-file": "Index.tsx",
                                    "data-component-name": "li",
                                    "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20gap-2%22%7D",
                                    className: "flex items-center gap-2",
                                    children: [g.jsx(De, {
                                        "data-lov-id": "src/pages/Index.tsx:279:20",
                                        "data-lov-name": "CheckCircle",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "279",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "CheckCircle",
                                        "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20text-success%22%7D",
                                        className: "w-5 h-5 text-success"
                                    }), g.jsx("span", {
                                        "data-lov-id": "src/pages/Index.tsx:280:20",
                                        "data-lov-name": "span",
                                        "data-component-path": "src/pages/Index.tsx",
                                        "data-component-line": "280",
                                        "data-component-file": "Index.tsx",
                                        "data-component-name": "span",
                                        "data-component-content": "%7B%22text%22%3A%22White-glove%20delivery%22%7D",
                                        children: "White-glove delivery"
                                    })]
                                })]
                            }), g.jsx(un, {
                                "data-lov-id": "src/pages/Index.tsx:283:16",
                                "data-lov-name": "Button",
                                "data-component-path": "src/pages/Index.tsx",
                                "data-component-line": "283",
                                "data-component-file": "Index.tsx",
                                "data-component-name": "Button",
                                "data-component-content": "%7B%22text%22%3A%22Choose%20XL%22%2C%22className%22%3A%22w-full%22%7D",
                                variant: "accent",
                                size: "lg",
                                className: "w-full",
                                children: "Choose XL"
                            })]
                        })]
                    })]
                })]
            })
        }), g.jsxs("section", {
            "data-lov-id": "src/pages/Index.tsx:291:6",
            "data-lov-name": "section",
            "data-component-path": "src/pages/Index.tsx",
            "data-component-line": "291",
            "data-component-file": "Index.tsx",
            "data-component-name": "section",
            "data-component-content": "%7B%22className%22%3A%22py-20%20relative%20overflow-hidden%22%7D",
            className: "py-20 relative overflow-hidden",
            children: [g.jsx("div", {
                "data-lov-id": "src/pages/Index.tsx:292:8",
                "data-lov-name": "div",
                "data-component-path": "src/pages/Index.tsx",
                "data-component-line": "292",
                "data-component-file": "Index.tsx",
                "data-component-name": "div",
                "data-component-content": "%7B%22className%22%3A%22absolute%20inset-0%20gradient-hero%20opacity-5%22%7D",
                className: "absolute inset-0 gradient-hero opacity-5"
            }), g.jsx("div", {
                "data-lov-id": "src/pages/Index.tsx:293:8",
                "data-lov-name": "div",
                "data-component-path": "src/pages/Index.tsx",
                "data-component-line": "293",
                "data-component-file": "Index.tsx",
                "data-component-name": "div",
                "data-component-content": "%7B%22className%22%3A%22container%20mx-auto%20px-4%20text-center%20relative%20z-10%22%7D",
                className: "container mx-auto px-4 text-center relative z-10",
                children: g.jsxs("div", {
                    "data-lov-id": "src/pages/Index.tsx:294:10",
                    "data-lov-name": "div",
                    "data-component-path": "src/pages/Index.tsx",
                    "data-component-line": "294",
                    "data-component-file": "Index.tsx",
                    "data-component-name": "div",
                    "data-component-content": "%7B%22className%22%3A%22max-w-3xl%20mx-auto%22%7D",
                    className: "max-w-3xl mx-auto",
                    children: [g.jsx("h2", {
                        "data-lov-id": "src/pages/Index.tsx:295:12",
                        "data-lov-name": "h2",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "295",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "h2",
                        "data-component-content": "%7B%22text%22%3A%22Ready%20to%20Create%20Your%20Perfect%20Sign%3F%22%2C%22className%22%3A%22text-4xl%20md%3Atext-5xl%20font-bold%20mb-6%22%7D",
                        className: "text-4xl md:text-5xl font-bold mb-6",
                        children: "Ready to Create Your Perfect Sign?"
                    }), g.jsx("p", {
                        "data-lov-id": "src/pages/Index.tsx:298:12",
                        "data-lov-name": "p",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "298",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "p",
                        "data-component-content": "%7B%22text%22%3A%22Join%20thousands%20of%20satisfied%20customers%20who've%20made%20their%20events%20unforgettable%20with%20our%20AI-powered%20sign%20designs.%22%2C%22className%22%3A%22text-xl%20text-muted-foreground%20mb-8%22%7D",
                        className: "text-xl text-muted-foreground mb-8",
                        children: "Join thousands of satisfied customers who've made their events unforgettable with our AI-powered sign designs."
                    }), g.jsxs("div", {
                        "data-lov-id": "src/pages/Index.tsx:301:12",
                        "data-lov-name": "div",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "301",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "div",
                        "data-component-content": "%7B%22className%22%3A%22flex%20flex-col%20sm%3Aflex-row%20gap-4%20justify-center%22%7D",
                        className: "flex flex-col sm:flex-row gap-4 justify-center",
                        children: [g.jsx(un, {
                            "data-lov-id": "src/pages/Index.tsx:302:14",
                            "data-lov-name": "Button",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "302",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "Button",
                            "data-component-content": "%7B%22text%22%3A%22Start%20Your%20Design%22%2C%22className%22%3A%22text-lg%20px-10%20py-6%22%7D",
                            variant: "hero",
                            size: "lg",
                            className: "text-lg px-10 py-6",
                            children: "Start Your Design"
                        }), g.jsx(un, {
                            "data-lov-id": "src/pages/Index.tsx:305:14",
                            "data-lov-name": "Button",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "305",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "Button",
                            "data-component-content": "%7B%22text%22%3A%22Contact%20Us%22%2C%22className%22%3A%22text-lg%20px-10%20py-6%22%7D",
                            variant: "outline",
                            size: "lg",
                            className: "text-lg px-10 py-6",
                            children: "Contact Us"
                        })]
                    })]
                })
            })]
        }), g.jsx("footer", {
            "data-lov-id": "src/pages/Index.tsx:314:6",
            "data-lov-name": "footer",
            "data-component-path": "src/pages/Index.tsx",
            "data-component-line": "314",
            "data-component-file": "Index.tsx",
            "data-component-name": "footer",
            "data-component-content": "%7B%22className%22%3A%22bg-muted%20py-12%22%7D",
            className: "bg-muted py-12",
            children: g.jsx("div", {
                "data-lov-id": "src/pages/Index.tsx:315:8",
                "data-lov-name": "div",
                "data-component-path": "src/pages/Index.tsx",
                "data-component-line": "315",
                "data-component-file": "Index.tsx",
                "data-component-name": "div",
                "data-component-content": "%7B%22className%22%3A%22container%20mx-auto%20px-4%22%7D",
                className: "container mx-auto px-4",
                children: g.jsxs("div", {
                    "data-lov-id": "src/pages/Index.tsx:316:10",
                    "data-lov-name": "div",
                    "data-component-path": "src/pages/Index.tsx",
                    "data-component-line": "316",
                    "data-component-file": "Index.tsx",
                    "data-component-name": "div",
                    "data-component-content": "%7B%22className%22%3A%22text-center%22%7D",
                    className: "text-center",
                    children: [g.jsx("h3", {
                        "data-lov-id": "src/pages/Index.tsx:317:12",
                        "data-lov-name": "h3",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "317",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "h3",
                        "data-component-content": "%7B%22text%22%3A%22AI%20Event%20Signs%22%2C%22className%22%3A%22text-2xl%20font-bold%20mb-4%20gradient-primary%20bg-clip-text%20text-transparent%22%7D",
                        className: "text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent",
                        children: "AI Event Signs"
                    }), g.jsx("p", {
                        "data-lov-id": "src/pages/Index.tsx:320:12",
                        "data-lov-name": "p",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "320",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "p",
                        "data-component-content": "%7B%22text%22%3A%22Creating%20memorable%20moments%20with%20stunning%2C%20AI-powered%20event%20signage.%22%2C%22className%22%3A%22text-muted-foreground%20mb-6%22%7D",
                        className: "text-muted-foreground mb-6",
                        children: "Creating memorable moments with stunning, AI-powered event signage."
                    }), g.jsxs("div", {
                        "data-lov-id": "src/pages/Index.tsx:323:12",
                        "data-lov-name": "div",
                        "data-component-path": "src/pages/Index.tsx",
                        "data-component-line": "323",
                        "data-component-file": "Index.tsx",
                        "data-component-name": "div",
                        "data-component-content": "%7B%22className%22%3A%22flex%20justify-center%20space-x-6%20text-sm%20text-muted-foreground%22%7D",
                        className: "flex justify-center space-x-6 text-sm text-muted-foreground",
                        children: [g.jsx("a", {
                            "data-lov-id": "src/pages/Index.tsx:324:14",
                            "data-lov-name": "a",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "324",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "a",
                            "data-component-content": "%7B%22text%22%3A%22Privacy%20Policy%22%2C%22className%22%3A%22hover%3Atext-primary%20transition-colors%22%7D",
                            href: "#",
                            className: "hover:text-primary transition-colors",
                            children: "Privacy Policy"
                        }), g.jsx("a", {
                            "data-lov-id": "src/pages/Index.tsx:325:14",
                            "data-lov-name": "a",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "325",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "a",
                            "data-component-content": "%7B%22text%22%3A%22Terms%20of%20Service%22%2C%22className%22%3A%22hover%3Atext-primary%20transition-colors%22%7D",
                            href: "#",
                            className: "hover:text-primary transition-colors",
                            children: "Terms of Service"
                        }), g.jsx("a", {
                            "data-lov-id": "src/pages/Index.tsx:326:14",
                            "data-lov-name": "a",
                            "data-component-path": "src/pages/Index.tsx",
                            "data-component-line": "326",
                            "data-component-file": "Index.tsx",
                            "data-component-name": "a",
                            "data-component-content": "%7B%22text%22%3A%22Contact%22%2C%22className%22%3A%22hover%3Atext-primary%20transition-colors%22%7D",
                            href: "#",
                            className: "hover:text-primary transition-colors",
                            children: "Contact"
                        })]
                    })]
                })
            })
        })]
    }),
    PC = () => {
        const e = g2();
        return w.useEffect(() => {
            console.error("404 Error: User attempted to access non-existent route:", e.pathname)
        }, [e.pathname]), g.jsx("div", {
            "data-lov-id": "src/pages/NotFound.tsx:12:4",
            "data-lov-name": "div",
            "data-component-path": "src/pages/NotFound.tsx",
            "data-component-line": "12",
            "data-component-file": "NotFound.tsx",
            "data-component-name": "div",
            "data-component-content": "%7B%22className%22%3A%22flex%20min-h-screen%20items-center%20justify-center%20bg-gray-100%22%7D",
            className: "flex min-h-screen items-center justify-center bg-gray-100",
            children: g.jsxs("div", {
                "data-lov-id": "src/pages/NotFound.tsx:13:6",
                "data-lov-name": "div",
                "data-component-path": "src/pages/NotFound.tsx",
                "data-component-line": "13",
                "data-component-file": "NotFound.tsx",
                "data-component-name": "div",
                "data-component-content": "%7B%22className%22%3A%22text-center%22%7D",
                className: "text-center",
                children: [g.jsx("h1", {
                    "data-lov-id": "src/pages/NotFound.tsx:14:8",
                    "data-lov-name": "h1",
                    "data-component-path": "src/pages/NotFound.tsx",
                    "data-component-line": "14",
                    "data-component-file": "NotFound.tsx",
                    "data-component-name": "h1",
                    "data-component-content": "%7B%22text%22%3A%22404%22%2C%22className%22%3A%22mb-4%20text-4xl%20font-bold%22%7D",
                    className: "mb-4 text-4xl font-bold",
                    children: "404"
                }), g.jsx("p", {
                    "data-lov-id": "src/pages/NotFound.tsx:15:8",
                    "data-lov-name": "p",
                    "data-component-path": "src/pages/NotFound.tsx",
                    "data-component-line": "15",
                    "data-component-file": "NotFound.tsx",
                    "data-component-name": "p",
                    "data-component-content": "%7B%22text%22%3A%22Oops!%20Page%20not%20found%22%2C%22className%22%3A%22mb-4%20text-xl%20text-gray-600%22%7D",
                    className: "mb-4 text-xl text-gray-600",
                    children: "Oops! Page not found"
                }), g.jsx("a", {
                    "data-lov-id": "src/pages/NotFound.tsx:16:8",
                    "data-lov-name": "a",
                    "data-component-path": "src/pages/NotFound.tsx",
                    "data-component-line": "16",
                    "data-component-file": "NotFound.tsx",
                    "data-component-name": "a",
                    "data-component-content": "%7B%22text%22%3A%22Return%20to%20Home%22%2C%22className%22%3A%22text-blue-500%20underline%20hover%3Atext-blue-700%22%7D",
                    href: "/",
                    className: "text-blue-500 underline hover:text-blue-700",
                    children: "Return to Home"
                })]
            })
        })
    },
    AC = new Rw,
    TC = () => g.jsx(Ow, {
        "data-lov-id": "src/App.tsx:12:2",
        "data-lov-name": "QueryClientProvider",
        "data-component-path": "src/App.tsx",
        "data-component-line": "12",
        "data-component-file": "App.tsx",
        "data-component-name": "QueryClientProvider",
        "data-component-content": "%7B%7D",
        client: AC,
        children: g.jsxs(lw, {
            "data-lov-id": "src/App.tsx:13:4",
            "data-lov-name": "TooltipProvider",
            "data-component-path": "src/App.tsx",
            "data-component-line": "13",
            "data-component-file": "App.tsx",
            "data-component-name": "TooltipProvider",
            "data-component-content": "%7B%7D",
            children: [g.jsx(W0, {
                "data-lov-id": "src/App.tsx:14:6",
                "data-lov-name": "Toaster",
                "data-component-path": "src/App.tsx",
                "data-component-line": "14",
                "data-component-file": "App.tsx",
                "data-component-name": "Toaster",
                "data-component-content": "%7B%7D"
            }), g.jsx(Iy, {
                "data-lov-id": "src/App.tsx:15:6",
                "data-lov-name": "Sonner",
                "data-component-path": "src/App.tsx",
                "data-component-line": "15",
                "data-component-file": "App.tsx",
                "data-component-name": "Sonner",
                "data-component-content": "%7B%7D"
            }), g.jsx(yC, {
                "data-lov-id": "src/App.tsx:16:6",
                "data-lov-name": "BrowserRouter",
                "data-component-path": "src/App.tsx",
                "data-component-line": "16",
                "data-component-file": "App.tsx",
                "data-component-name": "BrowserRouter",
                "data-component-content": "%7B%7D",
                children: g.jsxs(xC, {
                    "data-lov-id": "src/App.tsx:17:8",
                    "data-lov-name": "Routes",
                    "data-component-path": "src/App.tsx",
                    "data-component-line": "17",
                    "data-component-file": "App.tsx",
                    "data-component-name": "Routes",
                    "data-component-content": "%7B%7D",
                    children: [g.jsx(tc, {
                        "data-lov-id": "src/App.tsx:18:10",
                        "data-lov-name": "Route",
                        "data-component-path": "src/App.tsx",
                        "data-component-line": "18",
                        "data-component-file": "App.tsx",
                        "data-component-name": "Route",
                        "data-component-content": "%7B%7D",
                        path: "/",
                        element: g.jsx(bC, {
                            "data-lov-id": "src/App.tsx:18:35",
                            "data-lov-name": "Index",
                            "data-component-path": "src/App.tsx",
                            "data-component-line": "18",
                            "data-component-file": "App.tsx",
                            "data-component-name": "Index",
                            "data-component-content": "%7B%7D"
                        })
                    }), g.jsx(tc, {
                        "data-lov-id": "src/App.tsx:20:10",
                        "data-lov-name": "Route",
                        "data-component-path": "src/App.tsx",
                        "data-component-line": "20",
                        "data-component-file": "App.tsx",
                        "data-component-name": "Route",
                        "data-component-content": "%7B%7D",
                        path: "*",
                        element: g.jsx(PC, {
                            "data-lov-id": "src/App.tsx:20:35",
                            "data-lov-name": "NotFound",
                            "data-component-path": "src/App.tsx",
                            "data-component-line": "20",
                            "data-component-file": "App.tsx",
                            "data-component-name": "NotFound",
                            "data-component-content": "%7B%7D"
                        })
                    })]
                })
            })]
        })
    });
$m(document.getElementById("root")).render(g.jsx(TC, {
    "data-lov-id": "src/main.tsx:5:52",
    "data-lov-name": "App",
    "data-component-path": "src/main.tsx",
    "data-component-line": "5",
    "data-component-file": "main.tsx",
    "data-component-name": "App",
    "data-component-content": "%7B%7D"
}));