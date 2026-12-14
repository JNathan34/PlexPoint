var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/_internal/utils.mjs
// @__NO_SIDE_EFFECTS__
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
// @__NO_SIDE_EFFECTS__
function notImplemented(name) {
  const fn = /* @__PURE__ */ __name(() => {
    throw /* @__PURE__ */ createNotImplementedError(name);
  }, "fn");
  return Object.assign(fn, { __unenv__: true });
}
// @__NO_SIDE_EFFECTS__
function notImplementedClass(name) {
  return class {
    __unenv__ = true;
    constructor() {
      throw new Error(`[unenv] ${name} is not implemented yet!`);
    }
  };
}
var init_utils = __esm({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/_internal/utils.mjs"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    __name(createNotImplementedError, "createNotImplementedError");
    __name(notImplemented, "notImplemented");
    __name(notImplementedClass, "notImplementedClass");
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs
var _timeOrigin, _performanceNow, nodeTiming, PerformanceEntry, PerformanceMark, PerformanceMeasure, PerformanceResourceTiming, PerformanceObserverEntryList, Performance, PerformanceObserver, performance;
var init_performance = __esm({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_utils();
    _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
    _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
    nodeTiming = {
      name: "node",
      entryType: "node",
      startTime: 0,
      duration: 0,
      nodeStart: 0,
      v8Start: 0,
      bootstrapComplete: 0,
      environment: 0,
      loopStart: 0,
      loopExit: 0,
      idleTime: 0,
      uvMetricsInfo: {
        loopCount: 0,
        events: 0,
        eventsWaiting: 0
      },
      detail: void 0,
      toJSON() {
        return this;
      }
    };
    PerformanceEntry = class {
      static {
        __name(this, "PerformanceEntry");
      }
      __unenv__ = true;
      detail;
      entryType = "event";
      name;
      startTime;
      constructor(name, options) {
        this.name = name;
        this.startTime = options?.startTime || _performanceNow();
        this.detail = options?.detail;
      }
      get duration() {
        return _performanceNow() - this.startTime;
      }
      toJSON() {
        return {
          name: this.name,
          entryType: this.entryType,
          startTime: this.startTime,
          duration: this.duration,
          detail: this.detail
        };
      }
    };
    PerformanceMark = class PerformanceMark2 extends PerformanceEntry {
      static {
        __name(this, "PerformanceMark");
      }
      entryType = "mark";
      constructor() {
        super(...arguments);
      }
      get duration() {
        return 0;
      }
    };
    PerformanceMeasure = class extends PerformanceEntry {
      static {
        __name(this, "PerformanceMeasure");
      }
      entryType = "measure";
    };
    PerformanceResourceTiming = class extends PerformanceEntry {
      static {
        __name(this, "PerformanceResourceTiming");
      }
      entryType = "resource";
      serverTiming = [];
      connectEnd = 0;
      connectStart = 0;
      decodedBodySize = 0;
      domainLookupEnd = 0;
      domainLookupStart = 0;
      encodedBodySize = 0;
      fetchStart = 0;
      initiatorType = "";
      name = "";
      nextHopProtocol = "";
      redirectEnd = 0;
      redirectStart = 0;
      requestStart = 0;
      responseEnd = 0;
      responseStart = 0;
      secureConnectionStart = 0;
      startTime = 0;
      transferSize = 0;
      workerStart = 0;
      responseStatus = 0;
    };
    PerformanceObserverEntryList = class {
      static {
        __name(this, "PerformanceObserverEntryList");
      }
      __unenv__ = true;
      getEntries() {
        return [];
      }
      getEntriesByName(_name, _type) {
        return [];
      }
      getEntriesByType(type) {
        return [];
      }
    };
    Performance = class {
      static {
        __name(this, "Performance");
      }
      __unenv__ = true;
      timeOrigin = _timeOrigin;
      eventCounts = /* @__PURE__ */ new Map();
      _entries = [];
      _resourceTimingBufferSize = 0;
      navigation = void 0;
      timing = void 0;
      timerify(_fn, _options) {
        throw createNotImplementedError("Performance.timerify");
      }
      get nodeTiming() {
        return nodeTiming;
      }
      eventLoopUtilization() {
        return {};
      }
      markResourceTiming() {
        return new PerformanceResourceTiming("");
      }
      onresourcetimingbufferfull = null;
      now() {
        if (this.timeOrigin === _timeOrigin) {
          return _performanceNow();
        }
        return Date.now() - this.timeOrigin;
      }
      clearMarks(markName) {
        this._entries = markName ? this._entries.filter((e) => e.name !== markName) : this._entries.filter((e) => e.entryType !== "mark");
      }
      clearMeasures(measureName) {
        this._entries = measureName ? this._entries.filter((e) => e.name !== measureName) : this._entries.filter((e) => e.entryType !== "measure");
      }
      clearResourceTimings() {
        this._entries = this._entries.filter((e) => e.entryType !== "resource" || e.entryType !== "navigation");
      }
      getEntries() {
        return this._entries;
      }
      getEntriesByName(name, type) {
        return this._entries.filter((e) => e.name === name && (!type || e.entryType === type));
      }
      getEntriesByType(type) {
        return this._entries.filter((e) => e.entryType === type);
      }
      mark(name, options) {
        const entry = new PerformanceMark(name, options);
        this._entries.push(entry);
        return entry;
      }
      measure(measureName, startOrMeasureOptions, endMark) {
        let start2;
        let end;
        if (typeof startOrMeasureOptions === "string") {
          start2 = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime;
          end = this.getEntriesByName(endMark, "mark")[0]?.startTime;
        } else {
          start2 = Number.parseFloat(startOrMeasureOptions?.start) || this.now();
          end = Number.parseFloat(startOrMeasureOptions?.end) || this.now();
        }
        const entry = new PerformanceMeasure(measureName, {
          startTime: start2,
          detail: {
            start: start2,
            end
          }
        });
        this._entries.push(entry);
        return entry;
      }
      setResourceTimingBufferSize(maxSize) {
        this._resourceTimingBufferSize = maxSize;
      }
      addEventListener(type, listener, options) {
        throw createNotImplementedError("Performance.addEventListener");
      }
      removeEventListener(type, listener, options) {
        throw createNotImplementedError("Performance.removeEventListener");
      }
      dispatchEvent(event) {
        throw createNotImplementedError("Performance.dispatchEvent");
      }
      toJSON() {
        return this;
      }
    };
    PerformanceObserver = class {
      static {
        __name(this, "PerformanceObserver");
      }
      __unenv__ = true;
      static supportedEntryTypes = [];
      _callback = null;
      constructor(callback) {
        this._callback = callback;
      }
      takeRecords() {
        return [];
      }
      disconnect() {
        throw createNotImplementedError("PerformanceObserver.disconnect");
      }
      observe(options) {
        throw createNotImplementedError("PerformanceObserver.observe");
      }
      bind(fn) {
        return fn;
      }
      runInAsyncScope(fn, thisArg, ...args) {
        return fn.call(thisArg, ...args);
      }
      asyncId() {
        return 0;
      }
      triggerAsyncId() {
        return 0;
      }
      emitDestroy() {
        return this;
      }
    };
    performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/node/perf_hooks.mjs
var init_perf_hooks = __esm({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/node/perf_hooks.mjs"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_performance();
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs
var init_performance2 = __esm({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs"() {
    init_perf_hooks();
    if (!("__unenv__" in performance)) {
      const proto = Performance.prototype;
      for (const key of Object.getOwnPropertyNames(proto)) {
        if (key !== "constructor" && !(key in performance)) {
          const desc = Object.getOwnPropertyDescriptor(proto, key);
          if (desc) {
            Object.defineProperty(performance, key, desc);
          }
        }
      }
    }
    globalThis.performance = performance;
    globalThis.Performance = Performance;
    globalThis.PerformanceEntry = PerformanceEntry;
    globalThis.PerformanceMark = PerformanceMark;
    globalThis.PerformanceMeasure = PerformanceMeasure;
    globalThis.PerformanceObserver = PerformanceObserver;
    globalThis.PerformanceObserverEntryList = PerformanceObserverEntryList;
    globalThis.PerformanceResourceTiming = PerformanceResourceTiming;
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/mock/noop.mjs
var noop_default;
var init_noop = __esm({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/mock/noop.mjs"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    noop_default = Object.assign(() => {
    }, { __unenv__: true });
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/node/console.mjs
import { Writable } from "node:stream";
var _console, _ignoreErrors, _stderr, _stdout, log, info, trace, debug, table, error, warn, createTask, clear, count, countReset, dir, dirxml, group, groupEnd, groupCollapsed, profile, profileEnd, time, timeEnd, timeLog, timeStamp, Console, _times, _stdoutErrorHandler, _stderrErrorHandler;
var init_console = __esm({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/node/console.mjs"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_noop();
    init_utils();
    _console = globalThis.console;
    _ignoreErrors = true;
    _stderr = new Writable();
    _stdout = new Writable();
    log = _console?.log ?? noop_default;
    info = _console?.info ?? log;
    trace = _console?.trace ?? info;
    debug = _console?.debug ?? log;
    table = _console?.table ?? log;
    error = _console?.error ?? log;
    warn = _console?.warn ?? error;
    createTask = _console?.createTask ?? /* @__PURE__ */ notImplemented("console.createTask");
    clear = _console?.clear ?? noop_default;
    count = _console?.count ?? noop_default;
    countReset = _console?.countReset ?? noop_default;
    dir = _console?.dir ?? noop_default;
    dirxml = _console?.dirxml ?? noop_default;
    group = _console?.group ?? noop_default;
    groupEnd = _console?.groupEnd ?? noop_default;
    groupCollapsed = _console?.groupCollapsed ?? noop_default;
    profile = _console?.profile ?? noop_default;
    profileEnd = _console?.profileEnd ?? noop_default;
    time = _console?.time ?? noop_default;
    timeEnd = _console?.timeEnd ?? noop_default;
    timeLog = _console?.timeLog ?? noop_default;
    timeStamp = _console?.timeStamp ?? noop_default;
    Console = _console?.Console ?? /* @__PURE__ */ notImplementedClass("console.Console");
    _times = /* @__PURE__ */ new Map();
    _stdoutErrorHandler = noop_default;
    _stderrErrorHandler = noop_default;
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/@cloudflare/unenv-preset/dist/runtime/node/console.mjs
var workerdConsole, assert, clear2, context, count2, countReset2, createTask2, debug2, dir2, dirxml2, error2, group2, groupCollapsed2, groupEnd2, info2, log2, profile2, profileEnd2, table2, time2, timeEnd2, timeLog2, timeStamp2, trace2, warn2, console_default;
var init_console2 = __esm({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/@cloudflare/unenv-preset/dist/runtime/node/console.mjs"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_console();
    workerdConsole = globalThis["console"];
    ({
      assert,
      clear: clear2,
      context: (
        // @ts-expect-error undocumented public API
        context
      ),
      count: count2,
      countReset: countReset2,
      createTask: (
        // @ts-expect-error undocumented public API
        createTask2
      ),
      debug: debug2,
      dir: dir2,
      dirxml: dirxml2,
      error: error2,
      group: group2,
      groupCollapsed: groupCollapsed2,
      groupEnd: groupEnd2,
      info: info2,
      log: log2,
      profile: profile2,
      profileEnd: profileEnd2,
      table: table2,
      time: time2,
      timeEnd: timeEnd2,
      timeLog: timeLog2,
      timeStamp: timeStamp2,
      trace: trace2,
      warn: warn2
    } = workerdConsole);
    Object.assign(workerdConsole, {
      Console,
      _ignoreErrors,
      _stderr,
      _stderrErrorHandler,
      _stdout,
      _stdoutErrorHandler,
      _times
    });
    console_default = workerdConsole;
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-console
var init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console = __esm({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-console"() {
    init_console2();
    globalThis.console = console_default;
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/node/internal/process/hrtime.mjs
var hrtime;
var init_hrtime = __esm({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/node/internal/process/hrtime.mjs"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    hrtime = /* @__PURE__ */ Object.assign(/* @__PURE__ */ __name(function hrtime2(startTime) {
      const now = Date.now();
      const seconds = Math.trunc(now / 1e3);
      const nanos = now % 1e3 * 1e6;
      if (startTime) {
        let diffSeconds = seconds - startTime[0];
        let diffNanos = nanos - startTime[0];
        if (diffNanos < 0) {
          diffSeconds = diffSeconds - 1;
          diffNanos = 1e9 + diffNanos;
        }
        return [diffSeconds, diffNanos];
      }
      return [seconds, nanos];
    }, "hrtime"), { bigint: /* @__PURE__ */ __name(function bigint() {
      return BigInt(Date.now() * 1e6);
    }, "bigint") });
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/node/internal/tty/read-stream.mjs
var ReadStream;
var init_read_stream = __esm({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/node/internal/tty/read-stream.mjs"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    ReadStream = class {
      static {
        __name(this, "ReadStream");
      }
      fd;
      isRaw = false;
      isTTY = false;
      constructor(fd) {
        this.fd = fd;
      }
      setRawMode(mode) {
        this.isRaw = mode;
        return this;
      }
    };
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/node/internal/tty/write-stream.mjs
var WriteStream;
var init_write_stream = __esm({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/node/internal/tty/write-stream.mjs"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    WriteStream = class {
      static {
        __name(this, "WriteStream");
      }
      fd;
      columns = 80;
      rows = 24;
      isTTY = false;
      constructor(fd) {
        this.fd = fd;
      }
      clearLine(dir3, callback) {
        callback && callback();
        return false;
      }
      clearScreenDown(callback) {
        callback && callback();
        return false;
      }
      cursorTo(x, y, callback) {
        callback && typeof callback === "function" && callback();
        return false;
      }
      moveCursor(dx, dy, callback) {
        callback && callback();
        return false;
      }
      getColorDepth(env2) {
        return 1;
      }
      hasColors(count4, env2) {
        return false;
      }
      getWindowSize() {
        return [this.columns, this.rows];
      }
      write(str, encoding, cb) {
        if (str instanceof Uint8Array) {
          str = new TextDecoder().decode(str);
        }
        try {
          console.log(str);
        } catch {
        }
        cb && typeof cb === "function" && cb();
        return false;
      }
    };
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/node/tty.mjs
var init_tty = __esm({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/node/tty.mjs"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_read_stream();
    init_write_stream();
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/node/internal/process/node-version.mjs
var NODE_VERSION;
var init_node_version = __esm({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/node/internal/process/node-version.mjs"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    NODE_VERSION = "22.14.0";
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/node/internal/process/process.mjs
import { EventEmitter } from "node:events";
var Process;
var init_process = __esm({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/unenv/dist/runtime/node/internal/process/process.mjs"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_tty();
    init_utils();
    init_node_version();
    Process = class _Process extends EventEmitter {
      static {
        __name(this, "Process");
      }
      env;
      hrtime;
      nextTick;
      constructor(impl) {
        super();
        this.env = impl.env;
        this.hrtime = impl.hrtime;
        this.nextTick = impl.nextTick;
        for (const prop of [...Object.getOwnPropertyNames(_Process.prototype), ...Object.getOwnPropertyNames(EventEmitter.prototype)]) {
          const value = this[prop];
          if (typeof value === "function") {
            this[prop] = value.bind(this);
          }
        }
      }
      // --- event emitter ---
      emitWarning(warning, type, code) {
        console.warn(`${code ? `[${code}] ` : ""}${type ? `${type}: ` : ""}${warning}`);
      }
      emit(...args) {
        return super.emit(...args);
      }
      listeners(eventName) {
        return super.listeners(eventName);
      }
      // --- stdio (lazy initializers) ---
      #stdin;
      #stdout;
      #stderr;
      get stdin() {
        return this.#stdin ??= new ReadStream(0);
      }
      get stdout() {
        return this.#stdout ??= new WriteStream(1);
      }
      get stderr() {
        return this.#stderr ??= new WriteStream(2);
      }
      // --- cwd ---
      #cwd = "/";
      chdir(cwd2) {
        this.#cwd = cwd2;
      }
      cwd() {
        return this.#cwd;
      }
      // --- dummy props and getters ---
      arch = "";
      platform = "";
      argv = [];
      argv0 = "";
      execArgv = [];
      execPath = "";
      title = "";
      pid = 200;
      ppid = 100;
      get version() {
        return `v${NODE_VERSION}`;
      }
      get versions() {
        return { node: NODE_VERSION };
      }
      get allowedNodeEnvironmentFlags() {
        return /* @__PURE__ */ new Set();
      }
      get sourceMapsEnabled() {
        return false;
      }
      get debugPort() {
        return 0;
      }
      get throwDeprecation() {
        return false;
      }
      get traceDeprecation() {
        return false;
      }
      get features() {
        return {};
      }
      get release() {
        return {};
      }
      get connected() {
        return false;
      }
      get config() {
        return {};
      }
      get moduleLoadList() {
        return [];
      }
      constrainedMemory() {
        return 0;
      }
      availableMemory() {
        return 0;
      }
      uptime() {
        return 0;
      }
      resourceUsage() {
        return {};
      }
      // --- noop methods ---
      ref() {
      }
      unref() {
      }
      // --- unimplemented methods ---
      umask() {
        throw createNotImplementedError("process.umask");
      }
      getBuiltinModule() {
        return void 0;
      }
      getActiveResourcesInfo() {
        throw createNotImplementedError("process.getActiveResourcesInfo");
      }
      exit() {
        throw createNotImplementedError("process.exit");
      }
      reallyExit() {
        throw createNotImplementedError("process.reallyExit");
      }
      kill() {
        throw createNotImplementedError("process.kill");
      }
      abort() {
        throw createNotImplementedError("process.abort");
      }
      dlopen() {
        throw createNotImplementedError("process.dlopen");
      }
      setSourceMapsEnabled() {
        throw createNotImplementedError("process.setSourceMapsEnabled");
      }
      loadEnvFile() {
        throw createNotImplementedError("process.loadEnvFile");
      }
      disconnect() {
        throw createNotImplementedError("process.disconnect");
      }
      cpuUsage() {
        throw createNotImplementedError("process.cpuUsage");
      }
      setUncaughtExceptionCaptureCallback() {
        throw createNotImplementedError("process.setUncaughtExceptionCaptureCallback");
      }
      hasUncaughtExceptionCaptureCallback() {
        throw createNotImplementedError("process.hasUncaughtExceptionCaptureCallback");
      }
      initgroups() {
        throw createNotImplementedError("process.initgroups");
      }
      openStdin() {
        throw createNotImplementedError("process.openStdin");
      }
      assert() {
        throw createNotImplementedError("process.assert");
      }
      binding() {
        throw createNotImplementedError("process.binding");
      }
      // --- attached interfaces ---
      permission = { has: /* @__PURE__ */ notImplemented("process.permission.has") };
      report = {
        directory: "",
        filename: "",
        signal: "SIGUSR2",
        compact: false,
        reportOnFatalError: false,
        reportOnSignal: false,
        reportOnUncaughtException: false,
        getReport: /* @__PURE__ */ notImplemented("process.report.getReport"),
        writeReport: /* @__PURE__ */ notImplemented("process.report.writeReport")
      };
      finalization = {
        register: /* @__PURE__ */ notImplemented("process.finalization.register"),
        unregister: /* @__PURE__ */ notImplemented("process.finalization.unregister"),
        registerBeforeExit: /* @__PURE__ */ notImplemented("process.finalization.registerBeforeExit")
      };
      memoryUsage = Object.assign(() => ({
        arrayBuffers: 0,
        rss: 0,
        external: 0,
        heapTotal: 0,
        heapUsed: 0
      }), { rss: /* @__PURE__ */ __name(() => 0, "rss") });
      // --- undefined props ---
      mainModule = void 0;
      domain = void 0;
      // optional
      send = void 0;
      exitCode = void 0;
      channel = void 0;
      getegid = void 0;
      geteuid = void 0;
      getgid = void 0;
      getgroups = void 0;
      getuid = void 0;
      setegid = void 0;
      seteuid = void 0;
      setgid = void 0;
      setgroups = void 0;
      setuid = void 0;
      // internals
      _events = void 0;
      _eventsCount = void 0;
      _exiting = void 0;
      _maxListeners = void 0;
      _debugEnd = void 0;
      _debugProcess = void 0;
      _fatalException = void 0;
      _getActiveHandles = void 0;
      _getActiveRequests = void 0;
      _kill = void 0;
      _preload_modules = void 0;
      _rawDebug = void 0;
      _startProfilerIdleNotifier = void 0;
      _stopProfilerIdleNotifier = void 0;
      _tickCallback = void 0;
      _disconnect = void 0;
      _handleQueue = void 0;
      _pendingMessage = void 0;
      _channel = void 0;
      _send = void 0;
      _linkedBinding = void 0;
    };
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/@cloudflare/unenv-preset/dist/runtime/node/process.mjs
var globalProcess, getBuiltinModule, workerdProcess, unenvProcess, exit, features, platform, _channel, _debugEnd, _debugProcess, _disconnect, _events, _eventsCount, _exiting, _fatalException, _getActiveHandles, _getActiveRequests, _handleQueue, _kill, _linkedBinding, _maxListeners, _pendingMessage, _preload_modules, _rawDebug, _send, _startProfilerIdleNotifier, _stopProfilerIdleNotifier, _tickCallback, abort, addListener, allowedNodeEnvironmentFlags, arch, argv, argv0, assert2, availableMemory, binding, channel, chdir, config, connected, constrainedMemory, cpuUsage, cwd, debugPort, disconnect, dlopen, domain, emit, emitWarning, env, eventNames, execArgv, execPath, exitCode, finalization, getActiveResourcesInfo, getegid, geteuid, getgid, getgroups, getMaxListeners, getuid, hasUncaughtExceptionCaptureCallback, hrtime3, initgroups, kill, listenerCount, listeners, loadEnvFile, mainModule, memoryUsage, moduleLoadList, nextTick, off, on, once, openStdin, permission, pid, ppid, prependListener, prependOnceListener, rawListeners, reallyExit, ref, release, removeAllListeners, removeListener, report, resourceUsage, send, setegid, seteuid, setgid, setgroups, setMaxListeners, setSourceMapsEnabled, setuid, setUncaughtExceptionCaptureCallback, sourceMapsEnabled, stderr, stdin, stdout, throwDeprecation, title, traceDeprecation, umask, unref, uptime, version, versions, _process, process_default;
var init_process2 = __esm({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/@cloudflare/unenv-preset/dist/runtime/node/process.mjs"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_hrtime();
    init_process();
    globalProcess = globalThis["process"];
    getBuiltinModule = globalProcess.getBuiltinModule;
    workerdProcess = getBuiltinModule("node:process");
    unenvProcess = new Process({
      env: globalProcess.env,
      hrtime,
      // `nextTick` is available from workerd process v1
      nextTick: workerdProcess.nextTick
    });
    ({ exit, features, platform } = workerdProcess);
    ({
      _channel,
      _debugEnd,
      _debugProcess,
      _disconnect,
      _events,
      _eventsCount,
      _exiting,
      _fatalException,
      _getActiveHandles,
      _getActiveRequests,
      _handleQueue,
      _kill,
      _linkedBinding,
      _maxListeners,
      _pendingMessage,
      _preload_modules,
      _rawDebug,
      _send,
      _startProfilerIdleNotifier,
      _stopProfilerIdleNotifier,
      _tickCallback,
      abort,
      addListener,
      allowedNodeEnvironmentFlags,
      arch,
      argv,
      argv0,
      assert: assert2,
      availableMemory,
      binding,
      channel,
      chdir,
      config,
      connected,
      constrainedMemory,
      cpuUsage,
      cwd,
      debugPort,
      disconnect,
      dlopen,
      domain,
      emit,
      emitWarning,
      env,
      eventNames,
      execArgv,
      execPath,
      exitCode,
      finalization,
      getActiveResourcesInfo,
      getegid,
      geteuid,
      getgid,
      getgroups,
      getMaxListeners,
      getuid,
      hasUncaughtExceptionCaptureCallback,
      hrtime: hrtime3,
      initgroups,
      kill,
      listenerCount,
      listeners,
      loadEnvFile,
      mainModule,
      memoryUsage,
      moduleLoadList,
      nextTick,
      off,
      on,
      once,
      openStdin,
      permission,
      pid,
      ppid,
      prependListener,
      prependOnceListener,
      rawListeners,
      reallyExit,
      ref,
      release,
      removeAllListeners,
      removeListener,
      report,
      resourceUsage,
      send,
      setegid,
      seteuid,
      setgid,
      setgroups,
      setMaxListeners,
      setSourceMapsEnabled,
      setuid,
      setUncaughtExceptionCaptureCallback,
      sourceMapsEnabled,
      stderr,
      stdin,
      stdout,
      throwDeprecation,
      title,
      traceDeprecation,
      umask,
      unref,
      uptime,
      version,
      versions
    } = unenvProcess);
    _process = {
      abort,
      addListener,
      allowedNodeEnvironmentFlags,
      hasUncaughtExceptionCaptureCallback,
      setUncaughtExceptionCaptureCallback,
      loadEnvFile,
      sourceMapsEnabled,
      arch,
      argv,
      argv0,
      chdir,
      config,
      connected,
      constrainedMemory,
      availableMemory,
      cpuUsage,
      cwd,
      debugPort,
      dlopen,
      disconnect,
      emit,
      emitWarning,
      env,
      eventNames,
      execArgv,
      execPath,
      exit,
      finalization,
      features,
      getBuiltinModule,
      getActiveResourcesInfo,
      getMaxListeners,
      hrtime: hrtime3,
      kill,
      listeners,
      listenerCount,
      memoryUsage,
      nextTick,
      on,
      off,
      once,
      pid,
      platform,
      ppid,
      prependListener,
      prependOnceListener,
      rawListeners,
      release,
      removeAllListeners,
      removeListener,
      report,
      resourceUsage,
      setMaxListeners,
      setSourceMapsEnabled,
      stderr,
      stdin,
      stdout,
      title,
      throwDeprecation,
      traceDeprecation,
      umask,
      uptime,
      version,
      versions,
      // @ts-expect-error old API
      domain,
      initgroups,
      moduleLoadList,
      reallyExit,
      openStdin,
      assert: assert2,
      binding,
      send,
      exitCode,
      channel,
      getegid,
      geteuid,
      getgid,
      getgroups,
      getuid,
      setegid,
      seteuid,
      setgid,
      setgroups,
      setuid,
      permission,
      mainModule,
      _events,
      _eventsCount,
      _exiting,
      _maxListeners,
      _debugEnd,
      _debugProcess,
      _fatalException,
      _getActiveHandles,
      _getActiveRequests,
      _kill,
      _preload_modules,
      _rawDebug,
      _startProfilerIdleNotifier,
      _stopProfilerIdleNotifier,
      _tickCallback,
      _disconnect,
      _handleQueue,
      _pendingMessage,
      _channel,
      _send,
      _linkedBinding
    };
    process_default = _process;
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-process
var init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process = __esm({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-process"() {
    init_process2();
    globalThis.process = process_default;
  }
});

// ../shared/portal/referral-core.js
function referralCookieName(request) {
  return new URL(request.url).protocol === "https:" ? "__Host-plexpoint_referral" : "plexpoint_local_referral";
}
function referralCookie(request, code, seconds = REFERRAL_COOKIE_SECONDS) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${referralCookieName(request)}=${code}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${seconds}${secure}`;
}
function readReferralCode(request) {
  const prefix = `${referralCookieName(request)}=`;
  const values = (request.headers.get("Cookie") || "").split(";").map((part) => part.trim()).filter((part) => part.startsWith(prefix));
  const code = values.length === 1 ? values[0].slice(prefix.length).toUpperCase() : "";
  return /^[A-Z0-9-]{6,32}$/.test(code) ? code : null;
}
function memberReferralCode(displayName2, userId) {
  const name = String(displayName2 || "MEMBER").normalize("NFKD").replace(/[^a-zA-Z0-9]/g, "").toUpperCase().slice(0, 12) || "MEMBER";
  const suffix = String(userId).replace(/[^a-fA-F0-9]/g, "").toUpperCase().slice(-6).padStart(6, "0");
  return `${name}-${suffix}`.slice(0, 32);
}
async function newAccountReferralStatements(db, request, user, now) {
  const statements = [db.prepare(`INSERT OR IGNORE INTO referral_codes(user_id, code, created_at)
    VALUES (?, ?, ?)`).bind(user.id, memberReferralCode(user.displayName, user.id), now)];
  const code = readReferralCode(request);
  if (!code) return statements;
  const referrer = await db.prepare("SELECT user_id FROM referral_codes WHERE code = ?").bind(code).first();
  if (!referrer || referrer.user_id === user.id) return statements;
  statements.push(db.prepare(`INSERT OR IGNORE INTO referrals
    (id, referrer_user_id, referred_user_id, status, created_at, updated_at)
    VALUES (?, ?, ?, 'registered', ?, ?)`).bind(crypto.randomUUID(), referrer.user_id, user.id, now, now));
  return statements;
}
var REFERRAL_COOKIE_SECONDS;
var init_referral_core = __esm({
  "../shared/portal/referral-core.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    REFERRAL_COOKIE_SECONDS = 30 * 24 * 60 * 60;
    __name(referralCookieName, "referralCookieName");
    __name(referralCookie, "referralCookie");
    __name(readReferralCode, "readReferralCode");
    __name(memberReferralCode, "memberReferralCode");
    __name(newAccountReferralStatements, "newAccountReferralStatements");
  }
});

// ../shared/portal/auth.js
function cookieName(request) {
  return new URL(request.url).protocol === "https:" ? "__Host-plexpoint_session" : "plexpoint_local_session";
}
function sessionCookie(request, token, seconds = SESSION_SECONDS) {
  const secure = new URL(request.url).protocol === "https:";
  const sameSite = secure ? "None" : "Lax";
  return `${cookieName(request)}=${token}; Path=/; HttpOnly; SameSite=${sameSite}; Max-Age=${seconds}${secure ? "; Secure" : ""}`;
}
function readToken(request) {
  const managerToken = request.headers.get("X-PlexPoint-Manager-Session") || "";
  if (isManagerOrigin(request.headers.get("Origin")) && /^[a-f0-9]{64}$/.test(managerToken)) return managerToken;
  const prefix = `${cookieName(request)}=`;
  const matches = (request.headers.get("Cookie") || "").split(";").map((part) => part.trim()).filter((part) => part.startsWith(prefix));
  const token = matches.length === 1 ? matches[0].slice(prefix.length) : "";
  return /^[a-f0-9]{64}$/.test(token) ? token : null;
}
function reply(data, status = 200, headers = {}) {
  return Response.json(data, { status, headers: {
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Vary": "Cookie",
    ...headers
  } });
}
function withHeaders(response, headers) {
  for (const [name, value] of Object.entries(headers)) response.headers.set(name, value);
  return response;
}
function managerCorsHeaders(request) {
  const origin = request.headers.get("Origin");
  if (!SIMPLY_PAY_MANAGER_ORIGINS.has(origin)) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-PlexPoint-Request, X-PlexPoint-Manager-Session",
    "Vary": "Cookie, Origin"
  };
}
function isManagerOrigin(value) {
  return SIMPLY_PAY_MANAGER_ORIGINS.has(value);
}
async function readBody(request, { allowManagerOrigin = false } = {}) {
  const url = new URL(request.url);
  const origin = request.headers.get("Origin");
  const allowedManagerRequest = allowManagerOrigin && SIMPLY_PAY_MANAGER_ORIGINS.has(origin);
  if (origin !== url.origin && !allowedManagerRequest || request.headers.get("X-PlexPoint-Request") !== "1" || !allowedManagerRequest && request.headers.get("Sec-Fetch-Site") === "cross-site") {
    throw new AuthError(403, "Please submit this form from My PlexPoint.");
  }
  if (request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    throw new AuthError(415, "Please send a JSON request.");
  }
  if (Number(request.headers.get("Content-Length")) > 4096) throw new AuthError(413, "The request is too large.");
  const reader = request.body?.getReader();
  if (!reader) throw new AuthError(400, "Please complete the form.");
  let size = 0;
  const chunks = [];
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 4096) {
        await reader.cancel();
        throw new AuthError(413, "The request is too large.");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    const data = JSON.parse(new TextDecoder().decode(bytes));
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error();
    return data;
  } catch {
    throw new AuthError(400, "Please complete the form with valid values.");
  }
}
function credentials(body, registering) {
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = body.password;
  if (email.length > 254 || !/^[^\s@\x00-\x1f\x7f]+@[^\s@\x00-\x1f\x7f]+\.[^\s@\x00-\x1f\x7f]+$/.test(email)) {
    throw new AuthError(400, "Enter a valid email address.");
  }
  if (typeof password !== "string" || password.length < (registering ? 15 : 1) || password.length > 128) {
    throw new AuthError(400, registering ? "Use a password between 15 and 128 characters." : "Enter your email and password.");
  }
  const displayName2 = typeof body.displayName === "string" ? body.displayName.trim() : "";
  if (registering && (!displayName2 || displayName2.length > 100 || /[\x00-\x1f\x7f]/.test(displayName2))) {
    throw new AuthError(400, "Enter a display name between 1 and 100 characters.");
  }
  return { email, password, displayName: displayName2 };
}
async function passwordHash(password, salt, iterations = ITERATIONS) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const saltBytes = Uint8Array.from(salt.match(/../g), (pair) => parseInt(pair, 16));
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: saltBytes, iterations }, key, 256));
}
function equalHash(left, right) {
  let difference = left.length ^ right.length;
  for (let i = 0; i < left.length; i++) difference |= left.charCodeAt(i) ^ (right.charCodeAt(i) || 0);
  return difference === 0;
}
async function rateLimit(db, request, action, email, now) {
  const ip = request.headers.get("CF-Connecting-IP") || "local";
  const buckets = [[`${action}:ip:${ip}`, action === "register" ? 10 : 30]];
  if (email !== null) buckets.push([`${action}:email:${email}`, 10]);
  const keys = await Promise.all(buckets.map(async ([key, limit]) => [await digest(key), limit]));
  const results = await db.batch(keys.map(([key]) => db.prepare(`
    INSERT INTO auth_rate_limits(key_hash, attempts, expires_at) VALUES (?, 1, ?)
    ON CONFLICT(key_hash) DO UPDATE SET
      attempts = CASE WHEN expires_at <= ? THEN 1 ELSE attempts + 1 END,
      expires_at = CASE WHEN expires_at <= ? THEN excluded.expires_at ELSE expires_at END
    RETURNING attempts`).bind(key, now + WINDOW_MS, now, now)));
  if (results.some((result, index) => result.results[0].attempts > keys[index][1])) {
    throw new AuthError(429, "Too many attempts. Please try again in 15 minutes.");
  }
}
function isAdminEmail(value) {
  return typeof value === "string" && value.trim().toLowerCase() === ADMIN_EMAIL;
}
function publicUser(row, proxyAvatar = false) {
  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name,
    createdAt: row.created_at,
    ...isAdminEmail(row.email) ? { isAdmin: true } : {},
    ...proxyAvatar ? { avatarUrl: "/api/portal/avatar" } : {},
    ...row.plex_username ? { plex: {
      username: row.plex_username,
      ...row.plex_avatar_url ? { avatarUrl: row.plex_avatar_url } : {}
    } } : {}
  };
}
async function plexAvatarColumnAvailable(db) {
  try {
    return Boolean(await db.prepare("SELECT name FROM pragma_table_info('plex_identities') WHERE name = 'avatar_url'").first());
  } catch {
    return false;
  }
}
async function withPlexAvatar(db, row) {
  if (!row?.id || !row.plex_username || !await plexAvatarColumnAvailable(db)) return row;
  const identity = await db.prepare("SELECT avatar_url FROM plex_identities WHERE user_id = ?").bind(row.id).first();
  return { ...row, plex_avatar_url: identity?.avatar_url || null };
}
async function sessionStatements(db, request, userId, now) {
  const token = randomHex(32);
  const statements = [db.prepare("INSERT INTO auth_sessions(token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)").bind(await digest(token), userId, now, now + SESSION_SECONDS * 1e3)];
  const previous = readToken(request);
  if (previous) statements.push(db.prepare("DELETE FROM auth_sessions WHERE token_hash = ?").bind(await digest(previous)));
  statements.push(db.prepare("DELETE FROM auth_sessions WHERE expires_at <= ?").bind(now));
  statements.push(db.prepare("DELETE FROM auth_rate_limits WHERE expires_at <= ?").bind(now));
  return { token, statements };
}
async function register(db, request, body, now) {
  const { email, password, displayName: displayName2 } = credentials(body, true);
  await rateLimit(db, request, "register", email, now);
  const salt = randomHex(16);
  const hash = await passwordHash(password, salt);
  const unavailable = /* @__PURE__ */ __name(() => new AuthError(400, "Unable to create this account. Try signing in, or contact support."), "unavailable");
  if (await db.prepare("SELECT id FROM users WHERE email = ?").bind(email).first()) throw unavailable();
  const id = crypto.randomUUID();
  const session = await sessionStatements(db, request, id, now);
  const referralStatements = await newAccountReferralStatements(db, request, { id, displayName: displayName2 }, now);
  try {
    await db.batch([
      db.prepare("INSERT INTO users(id, email, display_name, role, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)").bind(id, email, displayName2, isAdminEmail(email) ? "admin" : "user", now, now),
      db.prepare("INSERT INTO password_credentials(user_id, salt, password_hash, iterations, created_at) VALUES (?, ?, ?, ?, ?)").bind(id, salt, hash, ITERATIONS, now),
      ...referralStatements,
      ...session.statements
    ]);
  } catch (error3) {
    if (await db.prepare("SELECT id FROM users WHERE email = ?").bind(email).first()) throw unavailable();
    throw error3;
  }
  const response = reply(
    { user: publicUser({ id, email, display_name: displayName2, created_at: now }) },
    201,
    { "Set-Cookie": sessionCookie(request, session.token) }
  );
  if (readReferralCode(request)) response.headers.append("Set-Cookie", referralCookie(request, "", 0));
  return response;
}
async function login(db, request, body, now) {
  const { email, password } = credentials(body, false);
  await rateLimit(db, request, "login", email, now);
  const row = await db.prepare(`SELECT u.id, u.email, u.display_name, u.created_at, u.account_status,
    c.salt, c.password_hash, c.iterations, p.username AS plex_username FROM users u
    LEFT JOIN password_credentials c ON c.user_id = u.id
    LEFT JOIN plex_identities p ON p.user_id = u.id WHERE u.email = ?`).bind(email).first();
  const hash = await passwordHash(password, row?.salt || "00".repeat(16), row?.iterations || ITERATIONS);
  if (!equalHash(hash, row?.password_hash || "00".repeat(32)) || row?.account_status !== "enabled") {
    throw new AuthError(401, "Email or password is incorrect.");
  }
  const session = await sessionStatements(db, request, row.id, now);
  await db.batch(session.statements);
  return reply({ user: publicUser(await withPlexAvatar(db, row)) }, 200, { "Set-Cookie": sessionCookie(request, session.token) });
}
async function sessionUser(db, request, now = Date.now()) {
  const token = readToken(request);
  if (!token) return null;
  const tokenHash = await digest(token);
  const row = await db.prepare(`SELECT u.id, u.email, u.display_name, u.created_at,
    p.plex_id, p.username AS plex_username, l.tautulli_user_id
    FROM auth_sessions s JOIN users u ON u.id = s.user_id
    LEFT JOIN plex_identities p ON p.user_id = u.id
    LEFT JOIN plex_account_links l ON l.user_id = u.id
    WHERE s.token_hash = ? AND s.expires_at > ? AND u.account_status = 'enabled'`).bind(tokenHash, now).first();
  if (row && isAdminEmail(row.email) && isManagerOrigin(request.headers.get("Origin")) && request.headers.get("X-PlexPoint-Manager-Session") === token) {
    await db.prepare(`UPDATE auth_sessions SET expires_at = ?
      WHERE token_hash = ? AND expires_at > ? AND expires_at < ?`).bind(now + MANAGER_SESSION_MS, tokenHash, now, now + MANAGER_SESSION_MS - 24 * 60 * 60 * 1e3).run();
  }
  return row;
}
async function currentSession(db, request, now) {
  const row = await sessionUser(db, request, now);
  return reply(
    { user: row ? publicUser(await withPlexAvatar(db, row), true) : null },
    200,
    !row && readToken(request) ? { "Set-Cookie": sessionCookie(request, "", 0) } : {}
  );
}
async function authResponse(request, env2, action) {
  const cors = action === "login" ? managerCorsHeaders(request) : {};
  try {
    const url = new URL(request.url);
    if (url.protocol !== "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) {
      throw new AuthError(400, "Account access requires HTTPS.");
    }
    if (!["register", "login", "session", "logout"].includes(action)) throw new AuthError(404, "Not found.");
    const method = action === "session" ? "GET" : "POST";
    if (request.method === "OPTIONS" && action === "login") return new Response(null, { status: 204, headers: cors });
    if (request.method !== method) return reply({ message: "Method not allowed." }, 405, { Allow: method, ...cors });
    const body = method === "POST" ? await readBody(request, { allowManagerOrigin: action === "login" }) : null;
    if (!env2.PORTAL_DB) throw new AuthError(503, "Account services are not configured yet. Please try again later.");
    const db = env2.PORTAL_DB;
    const now = Date.now();
    if (action === "register") return await register(db, request, body, now);
    if (action === "login") return withHeaders(await login(db, request, body, now), cors);
    if (action === "session") return await currentSession(db, request, now);
    const token = readToken(request);
    if (token) await db.prepare("DELETE FROM auth_sessions WHERE token_hash = ?").bind(await digest(token)).run();
    return reply({ user: null }, 200, { "Set-Cookie": sessionCookie(request, "", 0) });
  } catch (error3) {
    if (!(error3 instanceof AuthError)) console.error(JSON.stringify({ event: "portal_auth_error", action, errorType: error3?.name || "UnknownError" }));
    return reply(
      { message: error3 instanceof AuthError ? error3.message : "Account services are temporarily unavailable. Please try again later." },
      error3 instanceof AuthError ? error3.status : 503,
      { ...error3.status === 429 ? { "Retry-After": "900" } : {}, ...cors }
    );
  }
}
var SESSION_SECONDS, MANAGER_SESSION_MS, ITERATIONS, WINDOW_MS, ADMIN_EMAIL, SIMPLY_PAY_MANAGER_ORIGINS, encoder, hex, randomHex, digest, AuthError;
var init_auth = __esm({
  "../shared/portal/auth.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_referral_core();
    SESSION_SECONDS = 7 * 24 * 60 * 60;
    MANAGER_SESSION_MS = 90 * 24 * 60 * 60 * 1e3;
    ITERATIONS = 1e5;
    WINDOW_MS = 15 * 60 * 1e3;
    ADMIN_EMAIL = "jacobnathan1718@gmail.com";
    SIMPLY_PAY_MANAGER_ORIGINS = /* @__PURE__ */ new Set([
      "https://simply-pay.pages.dev",
      "https://simply-pay.plexpoint.uk"
    ]);
    encoder = new TextEncoder();
    hex = /* @__PURE__ */ __name((bytes) => Array.from(new Uint8Array(bytes), (value) => value.toString(16).padStart(2, "0")).join(""), "hex");
    randomHex = /* @__PURE__ */ __name((length) => hex(crypto.getRandomValues(new Uint8Array(length))), "randomHex");
    digest = /* @__PURE__ */ __name(async (value) => hex(await crypto.subtle.digest("SHA-256", encoder.encode(value))), "digest");
    AuthError = class extends Error {
      static {
        __name(this, "AuthError");
      }
      constructor(status, message) {
        super(message);
        this.status = status;
      }
    };
    __name(cookieName, "cookieName");
    __name(sessionCookie, "sessionCookie");
    __name(readToken, "readToken");
    __name(reply, "reply");
    __name(withHeaders, "withHeaders");
    __name(managerCorsHeaders, "managerCorsHeaders");
    __name(isManagerOrigin, "isManagerOrigin");
    __name(readBody, "readBody");
    __name(credentials, "credentials");
    __name(passwordHash, "passwordHash");
    __name(equalHash, "equalHash");
    __name(rateLimit, "rateLimit");
    __name(isAdminEmail, "isAdminEmail");
    __name(publicUser, "publicUser");
    __name(plexAvatarColumnAvailable, "plexAvatarColumnAvailable");
    __name(withPlexAvatar, "withPlexAvatar");
    __name(sessionStatements, "sessionStatements");
    __name(register, "register");
    __name(login, "login");
    __name(sessionUser, "sessionUser");
    __name(currentSession, "currentSession");
    __name(authResponse, "authResponse");
  }
});

// ../shared/portal/overseerr.js
function configuredOverseerr(env2) {
  const apiKey = typeof env2.OVERSEERR_API_KEY === "string" ? env2.OVERSEERR_API_KEY.trim() : "";
  if (!/^[A-Za-z0-9+/_=-]{16,512}$/.test(apiKey)) {
    throw new AuthError(503, "Recent requests are not configured yet.");
  }
  let root;
  try {
    root = new URL(env2.OVERSEERR_URL || DEFAULT_OVERSEERR_URL);
  } catch {
    throw new AuthError(503, "Recent requests are not configured yet.");
  }
  if (root.protocol !== "https:" || root.username || root.password || root.search || root.hash) {
    throw new AuthError(503, "Recent requests are not configured yet.");
  }
  root.pathname = root.pathname.replace(/\/+$/, "").replace(/\/api\/v1$/i, "") || "/";
  const apiBase = new URL(`${root.pathname.replace(/\/+$/, "")}/api/v1/`, root.origin);
  return { root, apiBase, apiKey };
}
async function overseerrJson(config2, path, search, fetcher) {
  const url = new URL(path.replace(/^\/+/, ""), config2.apiBase);
  for (const [key, value] of Object.entries(search || {})) url.searchParams.set(key, String(value));
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8e3);
  try {
    const response = await fetcher(url, {
      headers: { Accept: "application/json", "X-Api-Key": config2.apiKey },
      // Workers does not implement redirect:"error". Manual mode keeps the
      // request on the fixed host and the status check rejects every 3xx.
      redirect: "manual",
      signal: controller.signal
    });
    if (!response.ok) throw new Error("upstream status");
    const declaredLength = Number(response.headers.get("Content-Length") || 0);
    if (declaredLength > MAX_JSON_BYTES) throw new Error("upstream response too large");
    const text2 = await response.text();
    if (text2.length > MAX_JSON_BYTES) throw new Error("upstream response too large");
    const data = JSON.parse(text2);
    if (!data || typeof data !== "object") throw new Error("upstream response");
    return data;
  } finally {
    clearTimeout(timeout);
  }
}
async function overseerrMutation(config2, path, body, fetcher) {
  const url = new URL(path.replace(/^\/+/, ""), config2.apiBase);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8e3);
  try {
    const response = await fetcher(url, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Api-Key": config2.apiKey
      },
      body: JSON.stringify(body),
      redirect: "manual",
      signal: controller.signal
    });
    if (!response.ok) throw new Error("upstream status");
    const declaredLength = Number(response.headers.get("Content-Length") || 0);
    if (declaredLength > MAX_JSON_BYTES) throw new Error("upstream response too large");
    const text2 = await response.text();
    if (text2.length > MAX_JSON_BYTES) throw new Error("upstream response too large");
    if (!text2.trim()) return null;
    const data = JSON.parse(text2);
    if (!data || typeof data !== "object") throw new Error("upstream response");
    return data;
  } finally {
    clearTimeout(timeout);
  }
}
async function findOverseerrUser(config2, account, fetcher) {
  const plexId = String(account.plex_id ?? account.plexId ?? "").trim();
  const email = normalized(account.email);
  const plexUsername = normalized(account.plex_username || account.plexUsername);
  let emailMatch = null;
  let usernameMatch = null;
  const inspectUsers = /* @__PURE__ */ __name((users) => {
    const plexMatch = users.find((candidate) => plexId && String(candidate?.plexId ?? "").trim() === plexId);
    emailMatch ||= users.find((candidate) => email && normalized(candidate?.email) === email) || null;
    usernameMatch ||= users.find((candidate) => plexUsername && normalized(candidate?.plexUsername) === plexUsername) || null;
    const legacyMatch = users.find((candidate) => candidate?.plexId == null && email && normalized(candidate?.email) === email && plexUsername && normalized(candidate?.plexUsername) === plexUsername);
    return plexMatch || legacyMatch;
  }, "inspectUsers");
  for (const query of [...new Set([email, plexUsername].filter(Boolean))]) {
    const payload = await overseerrJson(
      config2,
      "user",
      { take: 20, skip: 0, sort: "created", q: query },
      fetcher
    );
    const users = Array.isArray(payload.results) ? payload.results : [];
    const plexMatch = inspectUsers(users);
    if (plexMatch) return plexMatch;
  }
  if (!plexId) return emailMatch || usernameMatch;
  for (let page2 = 0; page2 < MAX_USER_PAGES; page2++) {
    const skip = page2 * USER_PAGE_SIZE;
    const payload = await overseerrJson(
      config2,
      "user",
      { take: USER_PAGE_SIZE, skip, sort: "created" },
      fetcher
    );
    const users = Array.isArray(payload.results) ? payload.results : [];
    const plexMatch = inspectUsers(users);
    if (plexMatch) return plexMatch;
    const resultCount = Number(payload?.pageInfo?.results);
    if (users.length < USER_PAGE_SIZE || Number.isSafeInteger(resultCount) && skip + users.length >= resultCount) break;
  }
  return emailMatch || usernameMatch;
}
function quotaLimit(value) {
  if (value === null || value === void 0 || value === "") return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed >= 0 ? parsed : null;
}
function nullableText(value, limit = 200) {
  const text2 = safeText(value, "", limit);
  return text2 || null;
}
function quotaPeriod(value) {
  return value === "days" || value === "calendarMonth" ? value : null;
}
function settingsPayload(settings, user, overrides = {}) {
  const source = settings && typeof settings === "object" ? settings : {};
  const payload = {
    username: nullableText(settings?.username ?? user?.username ?? user?.plexUsername),
    email: safeText(settings?.email ?? user?.email, "")
  };
  for (const field of ["discordId", "locale", "discoverRegion", "streamingRegion", "region"]) {
    if (Object.hasOwn(source, field)) payload[field] = safeText(source[field], "");
  }
  if (Object.hasOwn(source, "originalLanguage")) {
    payload.originalLanguage = nullableText(source.originalLanguage);
  }
  for (const field of [
    "movieQuotaLimit",
    "movieQuotaDays",
    "movieQuotaBonus",
    "tvQuotaLimit",
    "tvQuotaDays",
    "tvQuotaBonus"
  ]) {
    if (Object.hasOwn(source, field)) payload[field] = quotaLimit(source[field]);
  }
  for (const field of ["movieQuotaPeriod", "tvQuotaPeriod"]) {
    if (Object.hasOwn(source, field)) payload[field] = quotaPeriod(source[field]);
  }
  for (const field of ["watchlistSyncMovies", "watchlistSyncTv"]) {
    if (Object.hasOwn(source, field)) payload[field] = source[field] ?? null;
  }
  return { ...payload, ...overrides };
}
function quotaBonus(settings, quota, type) {
  const value = quotaLimit(settings?.[`${type}QuotaBonus`]) ?? quotaLimit(quota?.[type === "movie" ? "movie" : "tv"]?.bonus) ?? 0;
  if (value > 1e4) throw new Error("request service returned an invalid bonus allowance");
  return value;
}
function supportsQuotaBonus(settings, quota) {
  return Object.hasOwn(settings || {}, "movieQuotaBonus") || Object.hasOwn(settings || {}, "tvQuotaBonus") || Object.hasOwn(quota?.movie || {}, "bonus") || Object.hasOwn(quota?.tv || {}, "bonus");
}
function requestedQuotaLimit(quota, type, amount) {
  const current = quotaLimit(quota?.[type]?.limit);
  if (current === null) throw new Error("request service returned an invalid quota");
  if (current === 0) throw new Error(`${type} requests are already unlimited`);
  const next = current + amount;
  if (!Number.isSafeInteger(next) || next > 1e4) throw new Error("request limit adjustment too large");
  return next;
}
async function applyOverseerrRequestCredits(config2, user, { movies = 0, seasons = 0 } = {}, fetcher = fetch) {
  const userId = Number(user?.id);
  if (!Number.isInteger(userId) || userId < 1) throw new Error("request service user not found");
  if (!Number.isSafeInteger(movies) || movies < 0 || !Number.isSafeInteger(seasons) || seasons < 0 || movies + seasons < 1 || movies + seasons > 100) {
    throw new Error("invalid request limit adjustment");
  }
  const [settings, currentQuota] = await Promise.all([
    overseerrJson(config2, `user/${userId}/settings/main`, {}, fetcher),
    overseerrJson(config2, `user/${userId}/quota`, {}, fetcher)
  ]);
  if (supportsQuotaBonus(settings, currentQuota)) {
    const currentMovieBonus = quotaBonus(settings, currentQuota, "movie");
    const currentTvBonus = quotaBonus(settings, currentQuota, "tv");
    const nextMovieBonus = currentMovieBonus + movies;
    const nextTvBonus = currentTvBonus + seasons;
    if (nextMovieBonus > 1e4 || nextTvBonus > 1e4) {
      throw new Error("request bonus adjustment too large");
    }
    await overseerrMutation(config2, `user/${userId}/settings/main`, settingsPayload(settings, user, {
      movieQuotaBonus: nextMovieBonus,
      tvQuotaBonus: nextTvBonus
    }), fetcher);
    const savedQuota2 = await overseerrJson(config2, `user/${userId}/quota`, {}, fetcher);
    if (movies && quotaLimit(savedQuota2?.movie?.bonus) !== nextMovieBonus || seasons && quotaLimit(savedQuota2?.tv?.bonus) !== nextTvBonus) {
      throw new Error("request service did not save the bonus allowance");
    }
    return {
      mode: "monthly_bonus",
      movieValue: nextMovieBonus,
      tvValue: nextTvBonus
    };
  }
  const nextMovieLimit = movies ? requestedQuotaLimit(currentQuota, "movie", movies) : quotaLimit(settings.movieQuotaLimit);
  const nextTvLimit = seasons ? requestedQuotaLimit(currentQuota, "tv", seasons) : quotaLimit(settings.tvQuotaLimit);
  await overseerrMutation(config2, `user/${userId}/settings/main`, settingsPayload(settings, user, {
    movieQuotaLimit: nextMovieLimit,
    tvQuotaLimit: nextTvLimit
  }), fetcher);
  const savedQuota = await overseerrJson(config2, `user/${userId}/quota`, {}, fetcher);
  if (movies && quotaLimit(savedQuota?.movie?.limit) !== nextMovieLimit || seasons && quotaLimit(savedQuota?.tv?.limit) !== nextTvLimit) {
    throw new Error("request service did not save the quota adjustment");
  }
  return { mode: "quota_limit", movieValue: nextMovieLimit, tvValue: nextTvLimit };
}
function adminGrantAmount(value) {
  return Number.isSafeInteger(value) && value >= 0 && value <= 100 ? value : null;
}
async function adminRequestCreditsResponse(request, env2, fetcher = fetch) {
  try {
    const url = new URL(request.url);
    if (url.protocol !== "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) {
      throw new AuthError(400, "Account access requires HTTPS.");
    }
    if (request.method !== "POST") return reply({ message: "Method not allowed." }, 405, { Allow: "POST" });
    if (!env2.PORTAL_DB) throw new AuthError(503, "Account services are not configured yet. Please try again later.");
    const current = await sessionUser(env2.PORTAL_DB, request);
    if (!current) throw new AuthError(401, "Please sign in to continue.");
    if (!isAdminEmail(current.email)) throw new AuthError(403, "Administrator access is required.");
    const body = await readBody(request);
    const userId = typeof body.userId === "string" && body.userId.length <= 128 && !/[\x00-\x1f\x7f]/.test(body.userId) ? body.userId : "";
    const movies = adminGrantAmount(body.movies);
    const seasons = adminGrantAmount(body.seasons);
    if (!userId) throw new AuthError(400, "Select a valid member.");
    if (movies === null || seasons === null || movies + seasons < 1 || movies + seasons > 100) {
      throw new AuthError(400, "Add between 1 and 100 movie or season requests.");
    }
    const account = await env2.PORTAL_DB.prepare(`SELECT
      u.id, u.email, p.plex_id, p.username AS plex_username
      FROM users u LEFT JOIN plex_identities p ON p.user_id = u.id
      WHERE u.id = ?`).bind(userId).first();
    if (!account) throw new AuthError(404, "That user account could not be found.");
    const config2 = configuredOverseerr(env2);
    const overseerrUser = await findOverseerrUser(config2, account, fetcher);
    if (!overseerrUser || !Number.isInteger(Number(overseerrUser.id))) {
      throw new AuthError(409, "No matching request-service account was found. Ask the member to sign in there once, then retry.");
    }
    const limits = await applyOverseerrRequestCredits(config2, overseerrUser, { movies, seasons }, fetcher);
    try {
      await env2.PORTAL_DB.prepare(`INSERT INTO audit_events
        (id, actor_id, subject_user_id, action, details_json, created_at)
        VALUES (?, ?, ?, 'admin.requests_granted', ?, ?)`).bind(
        crypto.randomUUID(),
        current.id,
        account.id,
        JSON.stringify({
          movies,
          seasons,
          verifiedMode: limits.mode,
          verifiedMovies: limits.movieValue,
          verifiedSeasons: limits.tvValue
        }),
        Date.now()
      ).run();
    } catch (error3) {
      console.error(JSON.stringify({ event: "admin_request_credit_audit_failed", errorType: error3 instanceof Error ? error3.name : typeof error3 }));
    }
    return reply({
      granted: { movies, seasons },
      verified: { mode: limits.mode, movies: limits.movieValue, seasons: limits.tvValue }
    });
  } catch (error3) {
    if (!(error3 instanceof AuthError)) console.error(JSON.stringify({
      event: "admin_request_credit_error",
      errorType: error3 instanceof Error ? error3.name : typeof error3,
      errorMessage: error3 instanceof Error ? error3.message.slice(0, 200) : "Unknown error"
    }));
    return reply(
      { message: error3 instanceof AuthError ? error3.message : "Request credits could not be added. Please try again later." },
      error3 instanceof AuthError ? error3.status : 502
    );
  }
}
function safeText(value, fallback, limit = 200) {
  const text2 = typeof value === "string" ? value.trim().replace(/[\x00-\x1f\x7f]/g, "") : "";
  return text2 ? text2.slice(0, limit) : fallback;
}
function mediaType(media) {
  const type = normalized(media?.mediaType || media?.type);
  if (type === "tv" || type === "show") return "tv";
  if (type === "movie") return "movie";
  return media?.tvdbId ? "tv" : "movie";
}
function requestStatus(request) {
  const mediaStatus = Number(request?.media?.status);
  if (mediaStatus === 5) return "added";
  if (mediaStatus === 4) return "partial";
  if (mediaStatus === 3) return "processing";
  if (mediaStatus === 6) return "removed";
  const status = Number(request?.status);
  if (status === 3) return "declined";
  if (status === 2) return "approved";
  if (status === 1) return "pending";
  return "unknown";
}
function safePoster(path) {
  return typeof path === "string" && /^\/[A-Za-z0-9._/-]{1,300}$/.test(path) ? `https://image.tmdb.org/t/p/w185${path}` : null;
}
function safeTimestamp(value) {
  const parsed = typeof value === "string" ? Date.parse(value) : NaN;
  return Number.isFinite(parsed) ? parsed : null;
}
async function requestDetails(config2, request, fetcher) {
  const media = request?.media && typeof request.media === "object" ? request.media : {};
  const type = mediaType(media);
  const tmdbId = Number(media.tmdbId);
  let details = media;
  if (Number.isInteger(tmdbId) && tmdbId > 0 && tmdbId <= 2147483647) {
    try {
      details = await overseerrJson(config2, `${type}/${tmdbId}`, {}, fetcher);
    } catch (error3) {
      console.warn(JSON.stringify({ event: "overseerr_request_detail_unavailable", mediaType: type, errorType: error3 instanceof Error ? error3.name : typeof error3 }));
    }
  }
  const title2 = safeText(
    details.title || details.name || media.title || media.name,
    type === "tv" ? "TV request" : "Movie request"
  );
  const date = details.releaseDate || details.firstAirDate || details.release_date || details.first_air_date;
  const yearMatch = typeof date === "string" ? date.match(/^\d{4}/) : null;
  return {
    id: Number.isFinite(Number(request?.id)) ? Number(request.id) : null,
    title: title2,
    type,
    year: yearMatch ? Number(yearMatch[0]) : null,
    requestedAt: safeTimestamp(request?.createdAt),
    status: requestStatus(request),
    posterUrl: safePoster(details.posterPath || details.poster_path || media.posterPath || media.poster_path)
  };
}
async function requestsResponse(request, env2, fetcher = fetch) {
  try {
    const url = new URL(request.url);
    if (url.protocol !== "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) {
      throw new AuthError(400, "Account access requires HTTPS.");
    }
    if (request.method !== "GET") return reply({ message: "Method not allowed." }, 405, { Allow: "GET" });
    if (!env2.PORTAL_DB) throw new AuthError(503, "Account services are not configured yet. Please try again later.");
    const current = await sessionUser(env2.PORTAL_DB, request);
    if (!current) throw new AuthError(401, "Please sign in to view requests.");
    const config2 = configuredOverseerr(env2);
    const overseerrUser = await findOverseerrUser(config2, current, fetcher);
    if (!overseerrUser || !Number.isInteger(Number(overseerrUser.id))) return reply({ requests: [] });
    const payload = await overseerrJson(config2, `user/${Number(overseerrUser.id)}/requests`, { take: 4, skip: 0 }, fetcher);
    const recent = Array.isArray(payload.results) ? payload.results.slice(0, 4) : [];
    return reply({ requests: await Promise.all(recent.map((item) => requestDetails(config2, item, fetcher))) });
  } catch (error3) {
    if (!(error3 instanceof AuthError)) console.error(JSON.stringify({
      event: "overseerr_requests_error",
      errorType: error3 instanceof Error ? error3.name : typeof error3,
      errorMessage: error3 instanceof Error ? error3.message.slice(0, 200) : "Unknown error"
    }));
    return reply(
      { message: error3 instanceof AuthError ? error3.message : "Recent requests are temporarily unavailable. Please try again later." },
      error3 instanceof AuthError ? error3.status : 502
    );
  }
}
function safeAvatarSource(value, config2) {
  if (typeof value !== "string" || value.length > 2048) return null;
  try {
    const url = new URL(value, config2?.root || DEFAULT_OVERSEERR_URL);
    if (url.protocol !== "https:" || url.username || url.password || url.hash) return null;
    return url;
  } catch {
    return null;
  }
}
async function accountForAvatar(db, id) {
  const avatarSelect = await plexAvatarColumnAvailable(db) ? "p.avatar_url AS plex_avatar_url" : "NULL AS plex_avatar_url";
  return db.prepare(`SELECT u.id, u.email, p.plex_id, p.username AS plex_username, ${avatarSelect}
    FROM users u LEFT JOIN plex_identities p ON p.user_id = u.id WHERE u.id = ?`).bind(id).first();
}
async function proxiedAvatar(source, config2, fetcher) {
  if (source.origin !== config2?.root.origin) {
    return new Response(null, { status: 302, headers: { Location: source.href, "Cache-Control": "private, no-store", Vary: "Cookie" } });
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8e3);
  try {
    const response = await fetcher(source, {
      headers: { Accept: "image/avif,image/webp,image/png,image/jpeg,image/gif", "X-Api-Key": config2.apiKey },
      redirect: "manual",
      signal: controller.signal
    });
    if (!response.ok) throw new Error("upstream status");
    const type = (response.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
    if (!(/* @__PURE__ */ new Set(["image/avif", "image/webp", "image/png", "image/jpeg", "image/gif"])).has(type)) throw new Error("unsupported avatar");
    const declaredLength = Number(response.headers.get("Content-Length") || 0);
    if (declaredLength > MAX_AVATAR_BYTES) throw new Error("avatar too large");
    const body = await response.arrayBuffer();
    if (body.byteLength > MAX_AVATAR_BYTES) throw new Error("avatar too large");
    return new Response(body, { headers: {
      "Content-Type": type,
      "Cache-Control": "private, max-age=300",
      "X-Content-Type-Options": "nosniff",
      Vary: "Cookie"
    } });
  } finally {
    clearTimeout(timeout);
  }
}
async function avatarResponse(request, env2, fetcher = fetch) {
  try {
    const url = new URL(request.url);
    if (url.protocol !== "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) {
      throw new AuthError(400, "Account access requires HTTPS.");
    }
    if (request.method !== "GET") return new Response(null, { status: 405, headers: { Allow: "GET" } });
    if (!env2.PORTAL_DB) throw new AuthError(503, "Account services are not configured yet. Please try again later.");
    const current = await sessionUser(env2.PORTAL_DB, request);
    if (!current) throw new AuthError(401, "Please sign in to view this profile picture.");
    const requestedId = url.searchParams.get("userId") || current.id;
    if (!/^[A-Za-z0-9-]{1,64}$/.test(requestedId)) throw new AuthError(400, "Invalid account.");
    if (requestedId !== current.id && !isAdminEmail(current.email)) throw new AuthError(403, "Administrator access is required.");
    const account = await accountForAvatar(env2.PORTAL_DB, requestedId);
    if (!account) throw new AuthError(404, "Profile picture not found.");
    let config2 = null;
    let overseerrAvatar = null;
    try {
      config2 = configuredOverseerr(env2);
      const overseerrUser = await findOverseerrUser(config2, account, fetcher);
      overseerrAvatar = safeAvatarSource(overseerrUser?.avatar, config2);
    } catch (error3) {
      console.warn(JSON.stringify({ event: "overseerr_avatar_fallback", errorType: error3 instanceof Error ? error3.name : typeof error3 }));
    }
    const source = overseerrAvatar || safeAvatarSource(account.plex_avatar_url, null);
    if (!source) throw new AuthError(404, "Profile picture not found.");
    if (source.origin === config2?.root.origin) return await proxiedAvatar(source, config2, fetcher);
    return new Response(null, { status: 302, headers: { Location: source.href, "Cache-Control": "private, no-store", Vary: "Cookie" } });
  } catch (error3) {
    if (!(error3 instanceof AuthError)) console.error(JSON.stringify({ event: "portal_avatar_error", errorType: error3 instanceof Error ? error3.name : typeof error3 }));
    return reply(
      { message: error3 instanceof AuthError ? error3.message : "Profile picture is temporarily unavailable." },
      error3 instanceof AuthError ? error3.status : 502
    );
  }
}
var DEFAULT_OVERSEERR_URL, MAX_JSON_BYTES, MAX_AVATAR_BYTES, USER_PAGE_SIZE, MAX_USER_PAGES, normalized;
var init_overseerr = __esm({
  "../shared/portal/overseerr.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_auth();
    DEFAULT_OVERSEERR_URL = "https://request.plexpoint.uk";
    MAX_JSON_BYTES = 1e6;
    MAX_AVATAR_BYTES = 2e6;
    USER_PAGE_SIZE = 100;
    MAX_USER_PAGES = 20;
    __name(configuredOverseerr, "configuredOverseerr");
    __name(overseerrJson, "overseerrJson");
    __name(overseerrMutation, "overseerrMutation");
    normalized = /* @__PURE__ */ __name((value) => typeof value === "string" ? value.trim().toLowerCase() : "", "normalized");
    __name(findOverseerrUser, "findOverseerrUser");
    __name(quotaLimit, "quotaLimit");
    __name(nullableText, "nullableText");
    __name(quotaPeriod, "quotaPeriod");
    __name(settingsPayload, "settingsPayload");
    __name(quotaBonus, "quotaBonus");
    __name(supportsQuotaBonus, "supportsQuotaBonus");
    __name(requestedQuotaLimit, "requestedQuotaLimit");
    __name(applyOverseerrRequestCredits, "applyOverseerrRequestCredits");
    __name(adminGrantAmount, "adminGrantAmount");
    __name(adminRequestCreditsResponse, "adminRequestCreditsResponse");
    __name(safeText, "safeText");
    __name(mediaType, "mediaType");
    __name(requestStatus, "requestStatus");
    __name(safePoster, "safePoster");
    __name(safeTimestamp, "safeTimestamp");
    __name(requestDetails, "requestDetails");
    __name(requestsResponse, "requestsResponse");
    __name(safeAvatarSource, "safeAvatarSource");
    __name(accountForAvatar, "accountForAvatar");
    __name(proxiedAvatar, "proxiedAvatar");
    __name(avatarResponse, "avatarResponse");
  }
});

// ../shared/portal/referrals.js
function ensureHttps(request) {
  const url = new URL(request.url);
  if (url.protocol !== "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) {
    throw new AuthError(400, "Account access requires HTTPS.");
  }
  return url;
}
function mapAddon(row) {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    priceMinor: Number(row.price_minor),
    currency: row.currency,
    billingLabel: row.billing_label
  };
}
async function landingReferral(db, request) {
  const code = readReferralCode(request);
  const landingCode = new URL(request.url).searchParams.get("referred")?.toUpperCase();
  if (!code || landingCode !== code) return null;
  const row = await db.prepare(`SELECT rc.code, u.display_name
    FROM referral_codes rc JOIN users u ON u.id = rc.user_id
    WHERE rc.code = ? AND u.account_status = 'enabled'`).bind(code).first();
  return row ? { code: row.code, displayName: row.display_name } : null;
}
async function ensureOwnCode(db, user, now) {
  await db.prepare(`INSERT OR IGNORE INTO referral_codes(user_id, code, created_at) VALUES (?, ?, ?)`).bind(user.id, memberReferralCode(user.display_name, user.id), now).run();
  return db.prepare("SELECT code FROM referral_codes WHERE user_id = ?").bind(user.id).first();
}
function mapReferral(row) {
  return {
    id: row.id,
    status: row.status,
    member: row.referred_name,
    createdAt: Number(row.created_at),
    completedAt: row.completed_at == null ? null : Number(row.completed_at),
    referralNumber: row.referral_number == null ? null : Number(row.referral_number),
    reward: { movies: Number(row.reward_movie_requests), seasons: Number(row.reward_season_requests) },
    orderId: row.order_id || null
  };
}
function monthKey(now) {
  return new Date(now).toISOString().slice(0, 7);
}
async function referralCredits(db, userId) {
  const balance = await db.prepare(`SELECT movie_credits, season_credits, updated_at
    FROM referral_credit_balances WHERE user_id = ?`).bind(userId).first();
  const result = await db.prepare(`SELECT id, movie_requests, season_requests, month_key, status, created_at, applied_at
    FROM referral_redemptions WHERE user_id = ? ORDER BY created_at DESC LIMIT 24`).bind(userId).all();
  return {
    movies: Number(balance?.movie_credits || 0),
    seasons: Number(balance?.season_credits || 0),
    updatedAt: balance?.updated_at == null ? null : Number(balance.updated_at),
    redemptions: (result.results || []).map((row) => ({
      id: row.id,
      movies: Number(row.movie_requests),
      seasons: Number(row.season_requests),
      month: row.month_key,
      status: row.status,
      createdAt: Number(row.created_at),
      appliedAt: row.applied_at == null ? null : Number(row.applied_at)
    }))
  };
}
function requestCount(value, label) {
  if (!Number.isSafeInteger(value) || value < 0 || value > 100) {
    throw new AuthError(400, `Choose a valid number of ${label} requests.`);
  }
  return value;
}
async function redeemReferralRewards(db, env2, user, body, now, fetcher) {
  const movies = requestCount(body.movies, "movie");
  const seasons = requestCount(body.seasons, "season");
  if (movies + seasons < 1) throw new AuthError(400, "Choose at least one request credit to redeem.");
  const balance = await referralCredits(db, user.id);
  if (movies > balance.movies || seasons > balance.seasons) {
    throw new AuthError(409, "You cannot redeem more credits than you have available.");
  }
  const config2 = configuredOverseerr(env2);
  const overseerrUser = await findOverseerrUser(config2, user, fetcher);
  if (!overseerrUser || !Number.isInteger(Number(overseerrUser.id))) {
    throw new AuthError(409, "Your request-service account could not be found yet. Sign in to the request service once, then try again.");
  }
  const redemptionId = crypto.randomUUID();
  const currentMonth = monthKey(now);
  await db.prepare(`INSERT INTO referral_redemptions
    (id, user_id, movie_requests, season_requests, month_key, status, created_at)
    VALUES (?, ?, ?, ?, ?, 'pending', ?)`).bind(redemptionId, user.id, movies, seasons, currentMonth, now).run();
  const reserved = await db.prepare(`UPDATE referral_credit_balances
    SET movie_credits = movie_credits - ?, season_credits = season_credits - ?, updated_at = ?
    WHERE user_id = ? AND movie_credits >= ? AND season_credits >= ?`).bind(movies, seasons, now, user.id, movies, seasons).run();
  if (Number(reserved?.meta?.changes || 0) !== 1) {
    await db.prepare(`UPDATE referral_redemptions SET status = 'failed', failure_reason = ?, applied_at = ? WHERE id = ?`).bind("Credits changed before redemption.", now, redemptionId).run();
    throw new AuthError(409, "Your referral balance changed. Refresh the page and try again.");
  }
  try {
    await applyOverseerrRequestCredits(config2, overseerrUser, { movies, seasons }, fetcher);
    await db.batch([
      db.prepare(`UPDATE referral_redemptions SET status = 'applied', applied_at = ? WHERE id = ?`).bind(now, redemptionId),
      db.prepare(`INSERT INTO audit_events(id, actor_id, subject_user_id, action, details_json, created_at)
        VALUES (?, ?, ?, 'referral.credits_redeemed', ?, ?)`).bind(
        crypto.randomUUID(),
        user.id,
        user.id,
        JSON.stringify({ redemptionId, movies, seasons, month: currentMonth }),
        now
      )
    ]);
  } catch (error3) {
    await db.batch([
      db.prepare(`UPDATE referral_credit_balances
        SET movie_credits = movie_credits + ?, season_credits = season_credits + ?, updated_at = ?
        WHERE user_id = ?`).bind(movies, seasons, now, user.id),
      db.prepare(`UPDATE referral_redemptions SET status = 'failed', failure_reason = ?, applied_at = ? WHERE id = ?`).bind("The request service did not save the request allowance.", now, redemptionId)
    ]);
    console.error(JSON.stringify({ event: "referral_redemption_failed", errorType: error3 instanceof Error ? error3.name : typeof error3 }));
    throw new AuthError(502, "The request service could not add those requests to your account. Your referral credits were not used.");
  }
  return { movies, seasons, month: currentMonth };
}
async function referralAdminDetail(db, userId) {
  const inbound = await db.prepare(`SELECT r.*, rc.code AS referrer_code, u.display_name AS referrer_name,
      t.name AS tier_name
    FROM referrals r
    JOIN users u ON u.id = r.referrer_user_id
    JOIN referral_codes rc ON rc.user_id = r.referrer_user_id
    LEFT JOIN subscription_tiers t ON t.id = r.selected_tier_id
    WHERE r.referred_user_id = ?`).bind(userId).first();
  if (!inbound) return null;
  let addons = [];
  try {
    addons = JSON.parse(inbound.addons_json || "[]");
  } catch {
  }
  return {
    id: inbound.id,
    status: inbound.status,
    referredBy: { code: inbound.referrer_code, displayName: inbound.referrer_name },
    order: inbound.order_id ? {
      id: inbound.order_id,
      tierId: inbound.selected_tier_id,
      tier: inbound.tier_name,
      planPriceMinor: Number(inbound.plan_price_minor || 0),
      addons,
      addonsTotalMinor: Number(inbound.addons_total_minor || 0),
      totalMinor: Number(inbound.order_total_minor || 0),
      currency: inbound.currency
    } : null,
    qualified: inbound.status === "completed",
    rewardIssued: inbound.rewarded_at != null,
    referralNumber: inbound.referral_number == null ? null : Number(inbound.referral_number),
    reward: { movies: Number(inbound.reward_movie_requests), seasons: Number(inbound.reward_season_requests) }
  };
}
async function memberDashboard(db, request, user, now) {
  const ownCode = await ensureOwnCode(db, user, now);
  const result = await db.prepare(`SELECT r.id, r.status, r.created_at, r.completed_at, r.referral_number,
      r.reward_movie_requests, r.reward_season_requests, r.order_id, u.display_name AS referred_name
    FROM referrals r JOIN users u ON u.id = r.referred_user_id
    WHERE r.referrer_user_id = ? ORDER BY r.created_at DESC`).bind(user.id).all();
  const referrals = (result.results || []).map(mapReferral);
  const rewarded = referrals.filter((item) => item.referralNumber != null);
  const totals = rewarded.reduce((value, item) => ({
    movies: value.movies + item.reward.movies,
    seasons: value.seasons + item.reward.seasons
  }), { movies: 0, seasons: 0 });
  const inbound = await referralAdminDetail(db, user.id);
  const tiers = await db.prepare(`SELECT id, name, monthly_price_minor, currency FROM subscription_tiers
    WHERE enabled = 1 AND monthly_price_minor > 0 ORDER BY sort_order, name`).all();
  const addons = await db.prepare(`SELECT id, name, description, price_minor, currency, billing_label
    FROM addon_catalog WHERE enabled = 1 ORDER BY sort_order, name`).all();
  const completed = rewarded.length;
  const nextReward = REWARDS.find((reward) => reward.number > completed) || null;
  const credits = await referralCredits(db, user.id);
  return {
    landing: await landingReferral(db, request),
    dashboard: {
      code: ownCode.code,
      link: `${new URL(request.url).origin}/join/${encodeURIComponent(ownCode.code)}`,
      completed,
      maximum: MAX_REFERRALS,
      totals,
      available: { movies: credits.movies, seasons: credits.seasons },
      currentMonth: monthKey(now),
      redemptions: credits.redemptions,
      nextReward,
      rewards: REWARDS,
      referrals
    },
    inbound,
    plans: (tiers.results || []).map((tier) => ({
      id: tier.id,
      name: tier.name,
      monthlyPriceMinor: Number(tier.monthly_price_minor),
      currency: tier.currency
    })),
    addons: (addons.results || []).map(mapAddon)
  };
}
async function saveOrder(db, user, body, now) {
  const inbound = await db.prepare(`SELECT id, status FROM referrals WHERE referred_user_id = ?`).bind(user.id).first();
  if (!inbound) throw new AuthError(409, "Open a valid friend referral link before choosing a plan.");
  if (!["registered", "awaiting_payment"].includes(inbound.status)) {
    throw new AuthError(409, "This referral order has already been completed.");
  }
  const tierId = typeof body.tierId === "string" ? body.tierId : "";
  const tier = await db.prepare(`SELECT id, name, monthly_price_minor, currency FROM subscription_tiers
    WHERE id = ? AND enabled = 1 AND monthly_price_minor > 0`).bind(tierId).first();
  if (!tier) throw new AuthError(400, "Choose an available paid plan.");
  if (!Array.isArray(body.addons) || body.addons.length > 10) throw new AuthError(400, "Choose valid extras.");
  const selected = [];
  const seen = /* @__PURE__ */ new Set();
  for (const item of body.addons) {
    if (!item || typeof item.id !== "string" || seen.has(item.id) || !Number.isSafeInteger(item.quantity) || item.quantity < 1 || item.quantity > 10) throw new AuthError(400, "Choose valid extra quantities.");
    seen.add(item.id);
    selected.push({ id: item.id, quantity: item.quantity });
  }
  let addons = [];
  if (selected.length) {
    const placeholders = selected.map(() => "?").join(",");
    const rows = await db.prepare(`SELECT id, name, price_minor, currency, billing_label FROM addon_catalog
      WHERE enabled = 1 AND id IN (${placeholders})`).bind(...selected.map((item) => item.id)).all();
    if ((rows.results || []).length !== selected.length) throw new AuthError(400, "Choose available extras.");
    const byId = new Map(rows.results.map((row) => [row.id, row]));
    addons = selected.map((item) => {
      const row = byId.get(item.id);
      return {
        id: item.id,
        name: row.name,
        quantity: item.quantity,
        unitPriceMinor: Number(row.price_minor),
        totalMinor: Number(row.price_minor) * item.quantity,
        billingLabel: row.billing_label
      };
    });
  }
  const addonsTotal = addons.reduce((sum, addon) => sum + addon.totalMinor, 0);
  const total = Number(tier.monthly_price_minor) + addonsTotal;
  const existing = await db.prepare("SELECT order_id FROM referrals WHERE id = ?").bind(inbound.id).first();
  const orderId = existing?.order_id || `PP-${crypto.randomUUID().replaceAll("-", "").slice(0, 10).toUpperCase()}`;
  await db.prepare(`UPDATE referrals SET status = 'awaiting_payment', selected_tier_id = ?, plan_price_minor = ?,
    addons_json = ?, addons_total_minor = ?, order_total_minor = ?, currency = ?, order_id = ?, updated_at = ?
    WHERE id = ? AND status IN ('registered', 'awaiting_payment')`).bind(tier.id, Number(tier.monthly_price_minor), JSON.stringify(addons), addonsTotal, total, tier.currency, orderId, now, inbound.id).run();
  return {
    id: orderId,
    username: user.plex_username || user.display_name,
    plan: tier.name,
    planPriceMinor: Number(tier.monthly_price_minor),
    addons,
    addonsTotalMinor: addonsTotal,
    totalMinor: total,
    currency: tier.currency
  };
}
function whatsappOrder(order, inbound) {
  const extras = order.addons.length ? order.addons.map((addon) => `${addon.quantity}\xD7 ${addon.name}`).join(", ") : "None";
  const message = [
    "Hi, I'd like to complete my PlexPoint order.",
    "",
    `Order: ${order.id}`,
    `Plex username: ${order.username}`,
    `Plan: ${order.plan}`,
    `Extras: ${extras}`,
    `Total: \xA3${(order.totalMinor / 100).toFixed(2)}`,
    `Referred by: ${inbound.referredBy.code}`
  ].join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
async function referralsResponse(request, env2, fetcher = fetch) {
  try {
    ensureHttps(request);
    if (!["GET", "POST"].includes(request.method)) return reply({ message: "Method not allowed." }, 405, { Allow: "GET, POST" });
    if (!env2.PORTAL_DB) throw new AuthError(503, "Account services are not configured yet. Please try again later.");
    const user = await sessionUser(env2.PORTAL_DB, request);
    if (!user) {
      if (request.method === "POST") throw new AuthError(401, "Please sign in to continue.");
      const landing = await landingReferral(env2.PORTAL_DB, request);
      return reply(
        { landing, dashboard: null, inbound: null, plans: [], addons: [] },
        200,
        !landing && readReferralCode(request) ? { "Set-Cookie": referralCookie(request, "", 0) } : {}
      );
    }
    const now = Date.now();
    if (request.method === "GET") return reply(await memberDashboard(env2.PORTAL_DB, request, user, now));
    const body = await readBody(request);
    if (body.action === "redeem_reward") {
      const redeemed = await redeemReferralRewards(env2.PORTAL_DB, env2, user, body, now, fetcher);
      const data2 = await memberDashboard(env2.PORTAL_DB, request, user, now);
      return reply({ ...data2, redeemed });
    }
    if (body.action !== "save_order") throw new AuthError(400, "Choose a valid referral action.");
    const order = await saveOrder(env2.PORTAL_DB, user, body, now);
    const data = await memberDashboard(env2.PORTAL_DB, request, user, now);
    return reply({ ...data, order, whatsappUrl: whatsappOrder(order, data.inbound) });
  } catch (error3) {
    return reply(
      { message: error3 instanceof AuthError ? error3.message : "Referral services are temporarily unavailable. Please try again later." },
      error3 instanceof AuthError ? error3.status : 503
    );
  }
}
async function adminReferralsResponse(request, env2) {
  try {
    ensureHttps(request);
    if (request.method !== "GET") return reply({ message: "Method not allowed." }, 405, { Allow: "GET" });
    if (!env2.PORTAL_DB) throw new AuthError(503, "Account services are not configured yet. Please try again later.");
    const user = await sessionUser(env2.PORTAL_DB, request);
    if (!user) throw new AuthError(401, "Please sign in to continue.");
    if (!isAdminEmail(user.email)) throw new AuthError(403, "Administrator access is required.");
    const rows = await env2.PORTAL_DB.prepare(`SELECT r.id, r.status, r.order_id, r.created_at, r.completed_at,
      r.referral_number, r.reward_movie_requests, r.reward_season_requests,
      referrer.display_name AS referrer_name, rc.code AS referrer_code,
      referred.id AS referred_user_id, referred.display_name AS referred_name,
      t.name AS tier_name, r.order_total_minor, r.currency
      FROM referrals r
      JOIN users referrer ON referrer.id = r.referrer_user_id
      JOIN referral_codes rc ON rc.user_id = r.referrer_user_id
      JOIN users referred ON referred.id = r.referred_user_id
      LEFT JOIN subscription_tiers t ON t.id = r.selected_tier_id
      ORDER BY r.updated_at DESC, r.created_at DESC`).all();
    return reply({ referrals: (rows.results || []).map((row) => ({
      id: row.id,
      status: row.status,
      referrer: { name: row.referrer_name, code: row.referrer_code },
      referred: { id: row.referred_user_id, name: row.referred_name },
      orderId: row.order_id || null,
      tier: row.tier_name || null,
      totalMinor: row.order_total_minor == null ? null : Number(row.order_total_minor),
      currency: row.currency,
      referralNumber: row.referral_number == null ? null : Number(row.referral_number),
      reward: { movies: Number(row.reward_movie_requests), seasons: Number(row.reward_season_requests) },
      createdAt: Number(row.created_at),
      completedAt: row.completed_at == null ? null : Number(row.completed_at)
    })) });
  } catch (error3) {
    return reply(
      { message: error3 instanceof AuthError ? error3.message : "Referral services are temporarily unavailable. Please try again later." },
      error3 instanceof AuthError ? error3.status : 503
    );
  }
}
async function referralLandingResponse(request, env2, code) {
  if (!env2.PORTAL_DB || request.method !== "GET") return new Response(null, { status: request.method === "GET" ? 503 : 405 });
  const normalized3 = typeof code === "string" ? code.toUpperCase() : "";
  if (!/^[A-Z0-9-]{6,32}$/.test(normalized3)) return Response.redirect(new URL("/account/?referral=invalid#account", request.url), 302);
  const valid = await env2.PORTAL_DB.prepare(`SELECT rc.code FROM referral_codes rc JOIN users u ON u.id = rc.user_id
    WHERE rc.code = ? AND u.account_status = 'enabled'`).bind(normalized3).first();
  if (!valid) return Response.redirect(new URL("/account/?referral=invalid#account", request.url), 302);
  return new Response(null, { status: 302, headers: {
    Location: new URL(`/account/?referred=${encodeURIComponent(valid.code)}#account`, request.url).href,
    "Set-Cookie": referralCookie(request, valid.code),
    "Cache-Control": "no-store"
  } });
}
var WHATSAPP_NUMBER, MAX_REFERRALS, REWARDS;
var init_referrals = __esm({
  "../shared/portal/referrals.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_auth();
    init_referral_core();
    init_overseerr();
    WHATSAPP_NUMBER = "447481861478";
    MAX_REFERRALS = 5;
    REWARDS = [
      { number: 1, seasons: 1, movies: 2 },
      { number: 2, seasons: 1, movies: 2 },
      { number: 3, seasons: 2, movies: 2 },
      { number: 4, seasons: 1, movies: 2 },
      { number: 5, seasons: 2, movies: 2 }
    ];
    __name(ensureHttps, "ensureHttps");
    __name(mapAddon, "mapAddon");
    __name(landingReferral, "landingReferral");
    __name(ensureOwnCode, "ensureOwnCode");
    __name(mapReferral, "mapReferral");
    __name(monthKey, "monthKey");
    __name(referralCredits, "referralCredits");
    __name(requestCount, "requestCount");
    __name(redeemReferralRewards, "redeemReferralRewards");
    __name(referralAdminDetail, "referralAdminDetail");
    __name(memberDashboard, "memberDashboard");
    __name(saveOrder, "saveOrder");
    __name(whatsappOrder, "whatsappOrder");
    __name(referralsResponse, "referralsResponse");
    __name(adminReferralsResponse, "adminReferralsResponse");
    __name(referralLandingResponse, "referralLandingResponse");
  }
});

// ../shared/portal/billing.js
function ensureHttps2(request) {
  const url = new URL(request.url);
  if (url.protocol !== "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) {
    throw new AuthError(400, "Account access requires HTTPS.");
  }
  return url;
}
function identifier(value, label = "account") {
  if (typeof value !== "string" || !value || value.length > 128 || /[\x00-\x1f\x7f]/.test(value)) {
    throw new AuthError(400, `Select a valid ${label}.`);
  }
  return value;
}
function dateTimestamp(value, label) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new AuthError(400, `Enter a valid ${label}.`);
  }
  const timestamp = Date.parse(`${value}T00:00:00.000Z`);
  if (!Number.isSafeInteger(timestamp) || timestamp < 0 || new Date(timestamp).toISOString().slice(0, 10) !== value) {
    throw new AuthError(400, `Enter a valid ${label}.`);
  }
  return timestamp;
}
function addCalendarMonths(timestamp, months, renewalDay) {
  const source = new Date(timestamp);
  const day = renewalDay ?? source.getUTCDate();
  const target = new Date(Date.UTC(source.getUTCFullYear(), source.getUTCMonth() + months, 1));
  const lastDay = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  target.setUTCDate(Math.min(day, lastDay));
  return target.getTime();
}
function billingRenewalDay(startsAt, firstDueAt) {
  const start2 = new Date(startsAt), end = new Date(firstDueAt);
  if (!Number.isFinite(end.getTime())) return start2.getUTCDate();
  const months = (end.getUTCFullYear() - start2.getUTCFullYear()) * 12 + end.getUTCMonth() - start2.getUTCMonth();
  return months > 0 && addCalendarMonths(startsAt, months) === end.getTime() ? start2.getUTCDate() : end.getUTCDate();
}
function startOfUtcDay(timestamp) {
  const date = new Date(timestamp);
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}
function startOfUtcMonth(timestamp) {
  const date = new Date(timestamp);
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1);
}
function missedMonthlyCycles(endsAt, now, renewalDay) {
  const today = startOfUtcDay(now);
  let cycles = 0;
  let nextCycleAt = Number(endsAt);
  while (cycles < 120 && addCalendarMonths(nextCycleAt, 1, renewalDay) <= today) {
    cycles += 1;
    nextCycleAt = addCalendarMonths(nextCycleAt, 1, renewalDay);
  }
  return cycles;
}
function monthlyCyclesCovered(startsAt, endsAt, renewalDay) {
  let cycles = 0;
  let boundary = Number(startsAt);
  while (cycles < 120 && boundary < Number(endsAt)) {
    cycles += 1;
    boundary = addCalendarMonths(boundary, 1, renewalDay);
  }
  return cycles;
}
function paymentState(period, now = Date.now()) {
  if (!period) return "none";
  if (period.status === "void") return "void";
  if (period.outstandingMinor === 0) return "paid";
  if (period.pendingMinor > 0) return "awaiting_confirmation";
  if (now >= period.endsAt) return "overdue";
  if (period.endsAt - now <= 7 * DAY_MS) return "due_soon";
  return period.confirmedMinor > 0 ? "partially_paid" : "unpaid";
}
function accruedBillingPeriod(row, now = Date.now()) {
  const amountDueMinor = Number(row.amount_due_minor);
  const confirmedMinor = Number(row.confirmed_minor || 0);
  const pendingMinor = Number(row.pending_minor || 0);
  const monthlyPriceMinor = Number(row.monthly_price_minor ?? row.amount_due_minor);
  const renewalDay = billingRenewalDay(Number(row.starts_at), Number(row.base_ends_at ?? row.ends_at));
  const includedCycles = monthlyPriceMinor <= 0 ? 0 : monthlyCyclesCovered(Number(row.starts_at), Number(row.ends_at), renewalDay);
  const scheduledAmountDueMinor = Math.max(amountDueMinor, monthlyPriceMinor * includedCycles);
  const missedCycles = row.status === "void" || monthlyPriceMinor <= 0 ? 0 : missedMonthlyCycles(Number(row.ends_at), now, renewalDay);
  const accruedAmountDueMinor = scheduledAmountDueMinor + monthlyPriceMinor * missedCycles;
  const period = {
    id: row.id,
    tierId: row.tier_id,
    tier: row.tier_name,
    startsAt: Number(row.starts_at),
    endsAt: Number(row.ends_at),
    amountDueMinor: accruedAmountDueMinor,
    storedAmountDueMinor: amountDueMinor,
    includedCycles,
    renewalDay,
    monthlyPriceMinor,
    missedCycles,
    monthsDue: monthlyPriceMinor > 0 ? Math.max(1, Math.ceil(accruedAmountDueMinor / monthlyPriceMinor)) : 0,
    currency: row.currency,
    status: row.status,
    confirmedMinor,
    pendingMinor,
    outstandingMinor: row.status === "void" ? 0 : Math.max(0, accruedAmountDueMinor - confirmedMinor),
    creditMinor: Math.max(0, confirmedMinor - accruedAmountDueMinor)
  };
  return { ...period, paymentStatus: paymentState(period, now) };
}
function mapPayment(row) {
  return {
    id: row.id,
    tierId: row.tier_id,
    tier: row.tier_name,
    amountMinor: Number(row.amount_minor),
    currency: row.currency,
    status: row.status,
    method: row.method,
    receivedAt: row.received_at == null ? null : Number(row.received_at),
    reference: row.provider_payment_id || null,
    note: row.note || null,
    coverageStartsAt: row.coverage_starts_at == null ? null : Number(row.coverage_starts_at),
    coverageEndsAt: row.coverage_ends_at == null ? null : Number(row.coverage_ends_at),
    coverageMonths: row.coverage_months == null ? null : Number(row.coverage_months),
    periodStartsAt: Number(row.period_starts_at),
    periodEndsAt: Number(row.period_ends_at)
  };
}
async function addonsForUser(db, userId, { includeInactive = false, now = Date.now() } = {}) {
  const result = await db.prepare(`SELECT
    a.id, a.name, a.description, ua.quantity, ua.starts_at, ua.ends_at, ua.duration_months
    FROM user_addons ua
    JOIN addon_catalog a ON a.id = ua.addon_id
    WHERE ua.user_id = ? AND a.enabled = 1
    ORDER BY a.sort_order, a.name`).bind(userId).all();
  return (result.results || []).map((addon) => ({
    id: addon.id,
    name: addon.name,
    description: addon.description,
    quantity: Number(addon.quantity),
    startsAt: addon.starts_at == null ? null : Number(addon.starts_at),
    endsAt: addon.ends_at == null ? null : Number(addon.ends_at),
    durationMonths: addon.duration_months == null ? null : Number(addon.duration_months),
    active: (addon.starts_at == null || Number(addon.starts_at) <= now) && (addon.ends_at == null || Number(addon.ends_at) > now)
  })).filter((addon) => includeInactive || addon.active);
}
async function billingForUser(db, userId, { includeVoided = false, includeInactiveAddons = false, now = Date.now() } = {}) {
  const addons = await addonsForUser(db, userId, { includeInactive: includeInactiveAddons, now });
  const subscription = await db.prepare(`SELECT
    s.id, s.tier_id, s.access_status, s.starts_at, s.ends_at, s.provider,
    t.name AS tier_name, t.monthly_price_minor, t.currency
    FROM subscriptions s JOIN subscription_tiers t ON t.id = s.tier_id
    WHERE s.user_id = ?`).bind(userId).first();
  if (!subscription) return { subscription: null, currentPeriod: null, payments: [], addons };
  const periodResult = await db.prepare(`SELECT
    bp.id, bp.tier_id, t.name AS tier_name, bp.starts_at, bp.ends_at,
    bp.amount_due_minor, COALESCE(bp.base_amount_due_minor, bp.amount_due_minor) AS monthly_price_minor,
    bp.currency, bp.status, bp.base_ends_at,
    COALESCE(SUM(CASE WHEN p.status = 'confirmed' THEN p.amount_minor ELSE 0 END), 0) AS confirmed_minor,
    COALESCE(SUM(CASE WHEN p.status = 'pending' THEN p.amount_minor ELSE 0 END), 0) AS pending_minor
    FROM billing_periods bp
    JOIN subscription_tiers t ON t.id = bp.tier_id
    LEFT JOIN payments p ON p.billing_period_id = bp.id
    WHERE bp.subscription_id = ?
    GROUP BY bp.id, bp.tier_id, t.name, bp.starts_at, bp.ends_at, bp.amount_due_minor,
      bp.base_amount_due_minor, bp.currency, bp.status, bp.base_ends_at
    ORDER BY bp.starts_at DESC LIMIT 24`).bind(subscription.id).all();
  const periods = (periodResult.results || []).map((row) => {
    const period = accruedBillingPeriod(row, now);
    return subscription.provider === "demo_seed" ? { ...period, missedCycles: 0, monthsDue: 1, outstandingMinor: 0, paymentStatus: "paid" } : period;
  });
  const currentPeriod = periods.find((period) => period.status === "open" && period.startsAt === Number(subscription.starts_at) && period.endsAt === Number(subscription.ends_at)) || periods.find((period) => period.status === "open") || null;
  const paymentResult = await db.prepare(`SELECT
    p.id, p.amount_minor, p.currency, p.status, p.method, p.received_at, p.provider_payment_id,
    p.note, p.coverage_starts_at, p.coverage_ends_at, p.coverage_months,
    bp.tier_id, t.name AS tier_name, bp.starts_at AS period_starts_at, bp.ends_at AS period_ends_at
    FROM payments p
    JOIN billing_periods bp ON bp.id = p.billing_period_id
    JOIN subscription_tiers t ON t.id = bp.tier_id
    WHERE bp.subscription_id = ? ${includeVoided ? "" : "AND p.status != 'void'"}
    ORDER BY COALESCE(p.received_at, p.created_at) DESC, p.created_at DESC LIMIT 50`).bind(subscription.id).all();
  const payments = (paymentResult.results || []).map(mapPayment);
  const lastPayment = payments.find((payment) => payment.status === "confirmed") || null;
  return {
    subscription: {
      id: subscription.id,
      tierId: subscription.tier_id,
      tier: subscription.tier_name,
      accessStatus: subscription.access_status,
      startsAt: subscription.starts_at == null ? null : Number(subscription.starts_at),
      endsAt: subscription.ends_at == null ? null : Number(subscription.ends_at),
      monthlyPriceMinor: Number(subscription.monthly_price_minor),
      currency: subscription.currency,
      ...subscription.provider === "demo_seed" ? { demo: true } : {}
    },
    currentPeriod,
    lastPayment,
    payments,
    addons
  };
}
async function authenticated(request, env2, admin = false) {
  ensureHttps2(request);
  if (!env2.PORTAL_DB) throw new AuthError(503, "Account services are not configured yet. Please try again later.");
  const current = await sessionUser(env2.PORTAL_DB, request);
  if (!current) throw new AuthError(401, "Please sign in to continue.");
  if (admin && !isAdminEmail(current.email)) throw new AuthError(403, "Administrator access is required.");
  return current;
}
async function targetUser(db, userId) {
  const row = await db.prepare("SELECT id, email, display_name, account_status FROM users WHERE id = ?").bind(identifier(userId)).first();
  if (!row) throw new AuthError(404, "That user account could not be found.");
  return { id: row.id, email: row.email, displayName: row.display_name, accountStatus: row.account_status };
}
async function adminDetail(db, userId, now = Date.now()) {
  const account = await targetUser(db, userId);
  const tiersResult = await db.prepare(`SELECT id, name, monthly_price_minor, currency
    FROM subscription_tiers WHERE enabled = 1 ORDER BY sort_order, name`).all();
  const addonsResult = await db.prepare(`SELECT id, name, description, price_minor, currency, billing_label
    FROM addon_catalog WHERE enabled = 1 ORDER BY sort_order, name`).all();
  return {
    account,
    tiers: (tiersResult.results || []).map((tier) => ({
      id: tier.id,
      name: tier.name,
      monthlyPriceMinor: Number(tier.monthly_price_minor),
      currency: tier.currency
    })),
    availableAddons: (addonsResult.results || []).map((addon) => ({
      id: addon.id,
      name: addon.name,
      description: addon.description,
      priceMinor: Number(addon.price_minor),
      currency: addon.currency,
      billingLabel: addon.billing_label
    })),
    billing: await billingForUser(db, userId, { includeVoided: true, includeInactiveAddons: true, now }),
    referral: await referralAdminDetail(db, userId)
  };
}
async function saveAddons(db, actor, body, now) {
  const userId = identifier(body.userId);
  await targetUser(db, userId);
  if (!Array.isArray(body.addons) || body.addons.length > 50) {
    throw new AuthError(400, "Select valid add-ons.");
  }
  const selected = [];
  const seen = /* @__PURE__ */ new Set();
  for (const item of body.addons) {
    const id = identifier(item?.id, "add-on");
    const quantity = item?.quantity;
    const startsAt = dateTimestamp(item?.startsOn, "add-on start date");
    const durationMonths = item?.durationMonths;
    if (seen.has(id) || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 99 || !Number.isSafeInteger(durationMonths) || durationMonths < 0 || durationMonths > 24) {
      throw new AuthError(400, "Select valid add-ons and quantities.");
    }
    seen.add(id);
    selected.push({
      id,
      quantity,
      startsAt,
      durationMonths,
      endsAt: durationMonths === 0 ? null : addCalendarMonths(startsAt, durationMonths)
    });
  }
  if (selected.length) {
    const placeholders = selected.map(() => "?").join(",");
    const result = await db.prepare(`SELECT id FROM addon_catalog
      WHERE enabled = 1 AND id IN (${placeholders})`).bind(...selected.map((item) => item.id)).all();
    if ((result.results || []).length !== selected.length) throw new AuthError(400, "Select available add-ons.");
  }
  const statements = [db.prepare("DELETE FROM user_addons WHERE user_id = ?").bind(userId)];
  for (const addon of selected) {
    statements.push(db.prepare(`INSERT INTO user_addons
      (user_id, addon_id, quantity, assigned_by, created_at, updated_at, starts_at, ends_at, duration_months)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`).bind(
      userId,
      addon.id,
      addon.quantity,
      actor.id,
      now,
      now,
      addon.startsAt,
      addon.endsAt,
      addon.durationMonths
    ));
  }
  statements.push(db.prepare(`INSERT INTO audit_events(id, actor_id, subject_user_id, action, details_json, created_at)
    VALUES (?, ?, ?, 'billing.addons_updated', ?, ?)`).bind(crypto.randomUUID(), actor.id, userId, JSON.stringify({ addons: selected }), now));
  await db.batch(statements);
  return adminDetail(db, userId, now);
}
async function savePlan(db, actor, body, now) {
  const userId = identifier(body.userId);
  await targetUser(db, userId);
  const tierId = identifier(body.tierId, "plan");
  const tier = await db.prepare(`SELECT id, name, monthly_price_minor, currency
    FROM subscription_tiers WHERE id = ? AND enabled = 1`).bind(tierId).first();
  if (!tier) throw new AuthError(400, "Select an available plan.");
  const accessStatus = typeof body.accessStatus === "string" ? body.accessStatus : "";
  if (!ACCESS_STATUSES.has(accessStatus)) throw new AuthError(400, "Select a valid access status.");
  const startsAt = dateTimestamp(body.startsOn, "plan start date");
  const endsAt = dateTimestamp(body.nextDueOn, "next payment due date");
  if (endsAt <= startsAt) throw new AuthError(400, "The next payment date must be after the plan start date.");
  const billedMonths = monthlyCyclesCovered(startsAt, endsAt, billingRenewalDay(startsAt, endsAt));
  const amountDueMinor = Number(tier.monthly_price_minor) * billedMonths;
  const existing = await db.prepare("SELECT id FROM subscriptions WHERE user_id = ?").bind(userId).first();
  const subscriptionId = existing?.id || crypto.randomUUID();
  const periodId = crypto.randomUUID();
  const reference = `manual:${subscriptionId}:${startsAt}`;
  const details = JSON.stringify({
    tierId,
    tier: tier.name,
    accessStatus,
    startsAt,
    endsAt,
    billedMonths,
    amountDueMinor,
    currency: tier.currency
  });
  await db.batch([
    db.prepare(`INSERT INTO subscriptions
      (id, user_id, tier_id, access_status, starts_at, ends_at, provider, version, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, 'manual', 1, ?, ?)
      ON CONFLICT(user_id) DO UPDATE SET tier_id = excluded.tier_id, access_status = excluded.access_status,
        starts_at = excluded.starts_at, ends_at = excluded.ends_at, version = subscriptions.version + 1,
        updated_at = excluded.updated_at`).bind(subscriptionId, userId, tierId, accessStatus, startsAt, endsAt, now, now),
    db.prepare(`INSERT INTO billing_periods
      (id, subscription_id, tier_id, starts_at, ends_at, amount_due_minor, currency, status, reference, created_at,
       base_ends_at, base_amount_due_minor)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'open', ?, ?, ?, ?)
      ON CONFLICT(reference) DO UPDATE SET tier_id = excluded.tier_id, ends_at = excluded.ends_at,
        amount_due_minor = excluded.amount_due_minor, currency = excluded.currency, status = 'open',
        base_ends_at = excluded.base_ends_at, base_amount_due_minor = excluded.base_amount_due_minor`).bind(
      periodId,
      subscriptionId,
      tierId,
      startsAt,
      endsAt,
      amountDueMinor,
      tier.currency,
      reference,
      now,
      endsAt,
      Number(tier.monthly_price_minor)
    ),
    db.prepare(`INSERT INTO audit_events(id, actor_id, subject_user_id, action, details_json, created_at)
      VALUES (?, ?, ?, 'billing.plan_updated', ?, ?)`).bind(crypto.randomUUID(), actor.id, userId, details, now)
  ]);
  return adminDetail(db, userId, now);
}
function displayName(value) {
  const name = typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
  if (!name || name.length > 100 || /[\x00-\x1f\x7f]/.test(name)) throw new AuthError(400, "Enter a name between 1 and 100 characters.");
  return name;
}
async function renameUser(db, actor, body, now) {
  const userId = identifier(body.userId);
  const account = await targetUser(db, userId);
  const name = displayName(body.displayName);
  await db.batch([
    db.prepare("UPDATE users SET display_name = ?, updated_at = ? WHERE id = ?").bind(name, now, userId),
    db.prepare(`INSERT INTO audit_events(id, actor_id, subject_user_id, action, details_json, created_at)
      VALUES (?, ?, ?, 'admin.user_renamed', ?, ?)`).bind(crypto.randomUUID(), actor.id, userId, JSON.stringify({ previousDisplayName: account.displayName, displayName: name }), now)
  ]);
  return adminDetail(db, userId, now);
}
async function removeUser(db, actor, body, now) {
  const userId = identifier(body.userId);
  const account = await targetUser(db, userId);
  if (account.id === actor.id || isAdminEmail(account.email)) throw new AuthError(400, "The administrator account cannot be removed.");
  if (account.accountStatus === "disabled") throw new AuthError(400, "This user has already been removed.");
  await db.batch([
    db.prepare("UPDATE users SET account_status = 'disabled', updated_at = ? WHERE id = ?").bind(now, userId),
    db.prepare(`INSERT INTO audit_events(id, actor_id, subject_user_id, action, details_json, created_at)
      VALUES (?, ?, ?, 'admin.user_removed', '{}', ?)`).bind(crypto.randomUUID(), actor.id, userId, now)
  ]);
  return { removedUserId: userId };
}
function demoCustomerEmail(username, index) {
  const localPart = username.toLowerCase().replace(/[^a-z0-9]+/g, ".").replace(/^\.+|\.+$/g, "");
  return `${localPart}@${DEMO_EMAIL_DOMAINS[index % DEMO_EMAIL_DOMAINS.length]}`;
}
function demoAvatarUrl(name) {
  return `https://plexpoint.uk/assets/demo-avatars/${name.trim().charAt(0).toLowerCase()}.png`;
}
async function createDemoUsers(db, actor, now) {
  const tiersResult = await db.prepare(`SELECT id, monthly_price_minor, currency
    FROM subscription_tiers WHERE enabled = 1 AND id IN ('bronze', 'gold', 'platinum')`).all();
  const tiers = new Map((tiersResult.results || []).map((tier) => [tier.id, tier]));
  if (!["bronze", "gold", "platinum"].every((tierId) => tiers.has(tierId))) {
    throw new AuthError(409, "The standard Bronze, Gold, and Platinum plans must be available before adding demo users.");
  }
  const monthlyTotalMinor = DEMO_CUSTOMERS.reduce((total, [, , tierId]) => total + Number(tiers.get(tierId).monthly_price_minor), 0);
  if (monthlyTotalMinor !== 2e4) throw new AuthError(409, "Demo plan prices no longer total \xA3200.00.");
  const dayStart = startOfUtcMonth(now);
  const nextDueAt = addCalendarMonths(dayStart, 1);
  const existing = await db.prepare("SELECT id FROM users WHERE id LIKE 'demo-customer-%'").all();
  const existingUserIds = new Set((existing.results || []).map((row) => row.id));
  const statements = [];
  let created = 0;
  for (const [index, [name, username, tierId]] of DEMO_CUSTOMERS.entries()) {
    const number = String(index + 1).padStart(2, "0");
    const userId = `demo-customer-${number}`;
    const email = demoCustomerEmail(username, index);
    if (existingUserIds.has(userId)) continue;
    const subscriptionId = `demo-subscription-${number}`;
    const periodId = `demo-period-${number}`;
    const paymentId = `demo-payment-${number}`;
    const avatarUrl = demoAvatarUrl(name);
    const tier = tiers.get(tierId);
    const amountMinor = Number(tier.monthly_price_minor);
    statements.push(
      db.prepare(`INSERT INTO users (id, email, display_name, account_status, created_at, updated_at)
        VALUES (?, ?, ?, 'enabled', ?, ?)`).bind(userId, email, name, now, now),
      db.prepare(`INSERT INTO subscriptions
        (id, user_id, tier_id, access_status, starts_at, ends_at, provider, provider_subscription_id, version, created_at, updated_at)
        VALUES (?, ?, ?, 'enabled', ?, ?, 'demo_seed', ?, 1, ?, ?)`).bind(subscriptionId, userId, tierId, dayStart, nextDueAt, userId, now, now),
      db.prepare(`INSERT INTO plex_identities (plex_id, user_id, username, linked_at, avatar_url)
        VALUES (?, ?, ?, ?, ?)
        ON CONFLICT(user_id) DO UPDATE SET username = excluded.username, avatar_url = excluded.avatar_url`).bind(`demo-plex-${number}`, userId, username, now, avatarUrl),
      db.prepare(`INSERT INTO billing_periods
        (id, subscription_id, tier_id, starts_at, ends_at, amount_due_minor, currency, status, reference, created_at,
         base_ends_at, base_amount_due_minor)
        VALUES (?, ?, ?, ?, ?, ?, ?, 'open', ?, ?, ?, ?)`).bind(
        periodId,
        subscriptionId,
        tierId,
        dayStart,
        nextDueAt,
        amountMinor,
        tier.currency,
        `demo:${userId}:${dayStart}`,
        now,
        nextDueAt,
        amountMinor
      ),
      db.prepare(`INSERT INTO payments
        (id, billing_period_id, amount_minor, currency, status, method, received_at, confirmed_at, recorded_by,
         provider, provider_payment_id, idempotency_key, created_at, coverage_starts_at, coverage_ends_at,
         coverage_months, period_extension_minor, note)
        VALUES (?, ?, ?, ?, 'confirmed', 'card', ?, ?, ?, 'demo_seed', ?, ?, ?, ?, ?, 1, 0, ?)`).bind(
        paymentId,
        periodId,
        amountMinor,
        tier.currency,
        dayStart,
        now,
        actor.id,
        paymentId,
        `demo-seed:${paymentId}`,
        now,
        dayStart,
        nextDueAt,
        "Demo payment"
      ),
      db.prepare(`INSERT INTO audit_events(id, actor_id, subject_user_id, action, details_json, created_at)
        VALUES (?, ?, ?, 'billing.demo_user_created', ?, ?)`).bind(crypto.randomUUID(), actor.id, userId, JSON.stringify({ demo: true, tierId, amountMinor }), now)
    );
    created += 1;
  }
  for (const [index, [name, username]] of DEMO_CUSTOMERS.entries()) {
    const number = String(index + 1).padStart(2, "0");
    const userId = `demo-customer-${number}`;
    const email = demoCustomerEmail(username, index);
    const avatarUrl = demoAvatarUrl(name);
    statements.push(db.prepare(`UPDATE users SET email = ?, display_name = ?, updated_at = ? WHERE id = ?`).bind(email, name, now, userId));
    statements.push(db.prepare(`INSERT INTO plex_identities (plex_id, user_id, username, linked_at, avatar_url)
      SELECT ?, id, ?, ?, ? FROM users WHERE id = ?
      ON CONFLICT(user_id) DO UPDATE SET username = excluded.username, avatar_url = excluded.avatar_url`).bind(`demo-plex-${number}`, username, now, avatarUrl, userId));
  }
  if (statements.length) await db.batch(statements);
  const reenabled = await db.prepare(`UPDATE users SET account_status = 'enabled', updated_at = ?
    WHERE id LIKE 'demo-customer-%' AND account_status = 'disabled'`).bind(now).run();
  return { created, reenabled: Number(reenabled.meta?.changes || 0), totalUsers: DEMO_CUSTOMERS.length, monthlyTotalMinor, currency: "GBP", enabled: true };
}
async function repairDemoProfiles(db, now) {
  const startsAt = startOfUtcMonth(now);
  const nextDueAt = addCalendarMonths(startsAt, 1);
  const statements = DEMO_CUSTOMERS.flatMap(([name, username], index) => {
    const number = String(index + 1).padStart(2, "0");
    const userId = `demo-customer-${number}`;
    const email = demoCustomerEmail(username, index);
    const avatarUrl = demoAvatarUrl(name);
    return [
      db.prepare("UPDATE users SET email = ?, display_name = ?, updated_at = ? WHERE id = ?").bind(email, name, now, userId),
      db.prepare(`INSERT INTO plex_identities (plex_id, user_id, username, linked_at, avatar_url)
      SELECT ?, id, ?, ?, ? FROM users WHERE id = ?
      ON CONFLICT(user_id) DO UPDATE SET username = excluded.username, avatar_url = excluded.avatar_url`).bind(`demo-plex-${number}`, username, now, avatarUrl, userId),
      db.prepare(`UPDATE subscriptions SET starts_at = ?, ends_at = ?, updated_at = ?
        WHERE id = ? AND provider = 'demo_seed'`).bind(startsAt, nextDueAt, now, `demo-subscription-${number}`),
      db.prepare(`UPDATE billing_periods SET starts_at = ?, ends_at = ?, base_ends_at = ?
        WHERE subscription_id = ?`).bind(startsAt, nextDueAt, nextDueAt, `demo-subscription-${number}`),
      db.prepare(`UPDATE payments SET received_at = ?, coverage_starts_at = ?, coverage_ends_at = ?
        WHERE id = ? AND provider = 'demo_seed'`).bind(startsAt, startsAt, nextDueAt, `demo-payment-${number}`)
    ];
  });
  await db.batch(statements);
}
async function demoUsersStatus(db, now) {
  await repairDemoProfiles(db, now);
  const result = await db.prepare(`SELECT
    COUNT(*) AS total,
    SUM(CASE WHEN account_status = 'enabled' THEN 1 ELSE 0 END) AS enabled
    FROM users WHERE id LIKE 'demo-customer-%'`).first();
  const total = Number(result?.total || 0);
  const enabled = Number(result?.enabled || 0);
  return { total, enabled, active: total > 0 && enabled > 0 };
}
async function setDemoUsersEnabled(db, actor, body, now) {
  if (typeof body.enabled !== "boolean") throw new AuthError(400, "Choose whether to show the demo users.");
  const status = await demoUsersStatus(db, now);
  if (!status.total) throw new AuthError(409, "Add the demo users before turning them on or off.");
  await db.prepare(`UPDATE users SET account_status = ?, updated_at = ?
    WHERE id LIKE 'demo-customer-%'`).bind(body.enabled ? "enabled" : "disabled", now).run();
  return { ...await demoUsersStatus(db, now), enabled: body.enabled };
}
async function recordPayment(db, actor, body, now) {
  const userId = identifier(body.userId);
  await targetUser(db, userId);
  const amountMinor = body.amountMinor;
  if (!Number.isSafeInteger(amountMinor) || amountMinor < 1 || amountMinor > 1e8) {
    throw new AuthError(400, "Enter a payment amount between \xA30.01 and \xA31,000,000.");
  }
  const method = typeof body.method === "string" ? body.method : "";
  if (!PAYMENT_METHODS.has(method)) throw new AuthError(400, "Select a valid payment method.");
  const receivedAt = dateTimestamp(body.receivedOn, "payment date");
  const today = new Date(now);
  const todayStart = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  if (receivedAt > todayStart) throw new AuthError(400, "The payment date cannot be in the future.");
  const reference = typeof body.reference === "string" ? body.reference.trim() : "";
  if (reference.length > 80 || /[\x00-\x1f\x7f]/.test(reference)) {
    throw new AuthError(400, "Keep the payment reference under 80 characters.");
  }
  if (reference && await db.prepare("SELECT id FROM payments WHERE provider = 'manual' AND provider_payment_id = ?").bind(reference).first()) throw new AuthError(409, "That payment reference has already been used.");
  const note = typeof body.note === "string" ? body.note.trim() : "";
  if (note.length > 500 || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(note)) {
    throw new AuthError(400, "Keep the payment note under 500 characters.");
  }
  const coverageMonths = body.coverageMonths;
  if (!Number.isSafeInteger(coverageMonths) || coverageMonths < 1 || coverageMonths > 24) {
    throw new AuthError(400, "Choose between 1 and 24 months for this payment.");
  }
  const period = await db.prepare(`SELECT
      bp.id, bp.currency, bp.starts_at, bp.ends_at, bp.amount_due_minor,
      COALESCE(bp.base_ends_at, bp.ends_at) AS base_ends_at,
      COALESCE(bp.base_amount_due_minor, bp.amount_due_minor) AS base_amount_due_minor,
      s.id AS subscription_id,
      COALESCE(SUM(CASE WHEN p.status = 'confirmed' THEN p.amount_minor ELSE 0 END), 0) AS confirmed_minor
    FROM subscriptions s
    JOIN billing_periods bp ON bp.subscription_id = s.id
    LEFT JOIN payments p ON p.billing_period_id = bp.id
    WHERE s.user_id = ? AND bp.status = 'open' AND bp.starts_at = s.starts_at AND bp.ends_at = s.ends_at
    GROUP BY bp.id, bp.currency, bp.starts_at, bp.ends_at, bp.amount_due_minor,
      bp.base_ends_at, bp.base_amount_due_minor, s.id
    ORDER BY bp.starts_at DESC LIMIT 1`).bind(userId).first();
  if (!period) throw new AuthError(409, "Assign a plan and billing dates before recording a payment.");
  const monthlyPriceMinor = Number(period.base_amount_due_minor);
  if (monthlyPriceMinor === 0) throw new AuthError(409, "This plan does not require payment.");
  const renewalDay = billingRenewalDay(Number(period.starts_at), Number(period.base_ends_at));
  const missedCycles = missedMonthlyCycles(Number(period.ends_at), receivedAt, renewalDay);
  const materializedEndsAt = missedCycles ? addCalendarMonths(Number(period.ends_at), missedCycles, renewalDay) : Number(period.ends_at);
  const scheduledAmountDueMinor = Math.max(
    Number(period.amount_due_minor),
    monthlyPriceMinor * monthlyCyclesCovered(Number(period.starts_at), Number(period.ends_at), renewalDay)
  );
  const accruedAmountDueMinor = scheduledAmountDueMinor + monthlyPriceMinor * missedCycles;
  const hasOutstandingBalance = Number(period.confirmed_minor) < accruedAmountDueMinor;
  const quickMark = body.quickMark === true;
  const confirmed = Number(period.confirmed_minor);
  const requestedStart = hasOutstandingBalance ? confirmed >= monthlyPriceMinor ? addCalendarMonths(Number(period.starts_at), Math.floor(confirmed / monthlyPriceMinor), renewalDay) : Number(period.starts_at) : Number(period.ends_at);
  if (quickMark) {
    const current = (await billingForUser(db, userId, { now })).currentPeriod;
    const expectedAmount = hasOutstandingBalance ? Math.min(
      accruedAmountDueMinor - confirmed,
      monthlyPriceMinor - confirmed % monthlyPriceMinor
    ) : monthlyPriceMinor;
    if (!current || current.id !== period.id || current.pendingMinor > 0 || receivedAt !== todayStart || coverageMonths !== 1 || amountMinor !== expectedAmount || reference !== "SP-" + period.id + "-" + requestedStart) {
      throw new AuthError(409, "The payment balance changed. Reload the member and try again.");
    }
  }
  const coverageStartsAt = quickMark ? requestedStart : hasOutstandingBalance ? Number(period.starts_at) : Number(period.ends_at);
  const coverageEndsAt = addCalendarMonths(coverageStartsAt, coverageMonths, renewalDay);
  const requestedCoverageMinor = monthlyPriceMinor * coverageMonths;
  const periodExtensionMinor = hasOutstandingBalance ? Math.max(0, requestedCoverageMinor - accruedAmountDueMinor) : requestedCoverageMinor;
  if (!Number.isSafeInteger(periodExtensionMinor) || periodExtensionMinor > 1e8) {
    throw new AuthError(400, "That coverage period is too large.");
  }
  const nextEndsAt = Math.max(materializedEndsAt, coverageEndsAt);
  const nextAmountDueMinor = accruedAmountDueMinor + periodExtensionMinor;
  const paymentId = crypto.randomUUID();
  const details = JSON.stringify({
    paymentId,
    amountMinor,
    currency: period.currency,
    method,
    receivedAt,
    coverageStartsAt,
    coverageEndsAt,
    coverageMonths,
    periodExtensionMinor,
    ...reference ? { reference } : {},
    ...note ? { note } : {}
  });
  const rewardSlot = `(SELECT MIN(candidate.n) FROM (
    SELECT 1 AS n UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5
    ) candidate WHERE NOT EXISTS (
      SELECT 1 FROM referrals used WHERE used.referrer_user_id = referrals.referrer_user_id
        AND used.referral_number = candidate.n AND used.rewarded_at IS NOT NULL
    ))`;
  await db.batch([
    db.prepare(`INSERT INTO payments
      (id, billing_period_id, amount_minor, currency, status, method, received_at, confirmed_at,
       recorded_by, provider, provider_payment_id, idempotency_key, created_at,
       coverage_starts_at, coverage_ends_at, coverage_months, period_extension_minor, note)
      VALUES (?, ?, ?, ?, 'confirmed', ?, ?, ?, ?, 'manual', ?, ?, ?, ?, ?, ?, ?, ?)`).bind(
      paymentId,
      period.id,
      amountMinor,
      period.currency,
      method,
      receivedAt,
      now,
      actor.id,
      reference || null,
      `manual:${paymentId}`,
      now,
      coverageStartsAt,
      coverageEndsAt,
      coverageMonths,
      periodExtensionMinor,
      note || null
    ),
    db.prepare(`UPDATE billing_periods
      SET ends_at = ?, amount_due_minor = ?,
        base_ends_at = COALESCE(base_ends_at, ?),
        base_amount_due_minor = COALESCE(base_amount_due_minor, ?)
      WHERE id = ?`).bind(
      nextEndsAt,
      nextAmountDueMinor,
      Number(period.base_ends_at),
      Number(period.base_amount_due_minor),
      period.id
    ),
    db.prepare(`UPDATE subscriptions SET ends_at = ?,
      access_status = CASE WHEN access_status = 'pending' AND EXISTS (
        SELECT 1 FROM referrals WHERE referred_user_id = ? AND status IN ('registered', 'awaiting_payment')
      ) THEN 'enabled' ELSE access_status END,
      version = version + 1, updated_at = ? WHERE id = ?`).bind(nextEndsAt, userId, now, period.subscription_id),
    db.prepare(`UPDATE referrals SET
      status = 'completed', completion_payment_id = ?, completed_at = ?,
      referral_number = ${rewardSlot},
      reward_movie_requests = CASE WHEN ${rewardSlot} IS NULL THEN 0 ELSE 2 END,
      reward_season_requests = CASE WHEN ${rewardSlot} IS NULL THEN 0
        WHEN ${rewardSlot} IN (3, 5) THEN 2 ELSE 1 END,
      rewarded_at = CASE WHEN ${rewardSlot} IS NULL THEN NULL ELSE ? END,
      updated_at = ?
      WHERE referred_user_id = ? AND status IN ('registered', 'awaiting_payment')
        AND completion_payment_id IS NULL
        AND EXISTS (SELECT 1 FROM subscriptions paid_subscription
          JOIN subscription_tiers paid_tier ON paid_tier.id = paid_subscription.tier_id
          WHERE paid_subscription.user_id = referrals.referred_user_id
            AND paid_subscription.access_status = 'enabled'
            AND paid_tier.monthly_price_minor > 0)`).bind(paymentId, now, now, now, userId),
    db.prepare(`INSERT INTO referral_credit_balances(user_id, movie_credits, season_credits, updated_at)
      SELECT referrer_user_id, reward_movie_requests, reward_season_requests, ? FROM referrals
      WHERE referred_user_id = ? AND completion_payment_id = ? AND rewarded_at IS NOT NULL
      ON CONFLICT(user_id) DO UPDATE SET
        movie_credits = referral_credit_balances.movie_credits + excluded.movie_credits,
        season_credits = referral_credit_balances.season_credits + excluded.season_credits,
        updated_at = excluded.updated_at`).bind(now, userId, paymentId),
    db.prepare(`INSERT INTO audit_events(id, actor_id, subject_user_id, action, details_json, created_at)
      VALUES (?, ?, ?, 'billing.payment_recorded', ?, ?)`).bind(crypto.randomUUID(), actor.id, userId, details, now),
    db.prepare(`INSERT INTO audit_events(id, actor_id, subject_user_id, action, details_json, created_at)
      SELECT ?, ?, ?, 'referral.reward_issued', ?, ? FROM referrals
      WHERE referred_user_id = ? AND completion_payment_id = ?`).bind(crypto.randomUUID(), actor.id, userId, JSON.stringify({ paymentId }), now, userId, paymentId)
  ]);
  return adminDetail(db, userId, now);
}
async function voidPayment(db, actor, body, now) {
  const userId = identifier(body.userId);
  const paymentId = identifier(body.paymentId, "payment");
  await targetUser(db, userId);
  const payment = await db.prepare(`SELECT p.id, p.billing_period_id, p.period_extension_minor,
      bp.amount_due_minor AS current_amount_due_minor, s.id AS subscription_id,
      COALESCE(bp.base_ends_at, bp.ends_at) AS base_ends_at,
      COALESCE(bp.base_amount_due_minor, bp.amount_due_minor) AS base_amount_due_minor,
      CASE WHEN bp.starts_at = s.starts_at AND bp.ends_at = s.ends_at THEN 1 ELSE 0 END AS is_current
    FROM payments p
    JOIN billing_periods bp ON bp.id = p.billing_period_id
    JOIN subscriptions s ON s.id = bp.subscription_id
    WHERE p.id = ? AND s.user_id = ? AND p.status != 'void'`).bind(paymentId, userId).first();
  if (!payment) throw new AuthError(404, "That payment could not be found or is already void.");
  const reward = await db.prepare(`SELECT r.referrer_user_id, r.reward_movie_requests, r.reward_season_requests,
      COALESCE(SUM(rr.movie_requests), 0) AS redeemed_movies,
      COALESCE(SUM(rr.season_requests), 0) AS redeemed_seasons
    FROM referrals r LEFT JOIN referral_redemptions rr
      ON rr.user_id = r.referrer_user_id AND rr.status = 'applied'
      AND rr.created_at >= COALESCE(r.completed_at, 0)
    WHERE r.referred_user_id = ? AND r.completion_payment_id = ?
    GROUP BY r.id, r.referrer_user_id, r.reward_movie_requests, r.reward_season_requests`).bind(userId, paymentId).first();
  if (reward && (Number(reward.redeemed_movies) > 0 || Number(reward.redeemed_seasons) > 0)) {
    throw new AuthError(409, "That referral reward has already been redeemed. Reduce the member's request-service allowance before voiding this payment.");
  }
  await db.batch([
    db.prepare("UPDATE payments SET status = 'void' WHERE id = ? AND status != 'void'").bind(paymentId),
    db.prepare(`UPDATE referrals SET status = 'awaiting_payment', completion_payment_id = NULL,
      completed_at = NULL, rewarded_at = NULL, referral_number = NULL,
      reward_movie_requests = 0, reward_season_requests = 0, updated_at = ?
      WHERE referred_user_id = ? AND completion_payment_id = ?`).bind(now, userId, paymentId),
    db.prepare(`UPDATE referral_credit_balances SET
      movie_credits = MAX(0, movie_credits - ?), season_credits = MAX(0, season_credits - ?), updated_at = ?
      WHERE user_id = ?`).bind(
      Number(reward?.reward_movie_requests || 0),
      Number(reward?.reward_season_requests || 0),
      now,
      reward?.referrer_user_id || ""
    ),
    db.prepare(`INSERT INTO audit_events(id, actor_id, subject_user_id, action, details_json, created_at)
      VALUES (?, ?, ?, 'billing.payment_voided', ?, ?)`).bind(crypto.randomUUID(), actor.id, userId, JSON.stringify({ paymentId }), now)
  ]);
  const activeCoverage = await db.prepare(`SELECT
      COALESCE(MAX(coverage_ends_at), ?) AS latest_coverage_end,
      COALESCE(SUM(period_extension_minor), 0) AS extension_minor
    FROM payments WHERE billing_period_id = ? AND status = 'confirmed'`).bind(Number(payment.base_ends_at), payment.billing_period_id).first();
  const nextEndsAt = Math.max(Number(payment.base_ends_at), Number(activeCoverage.latest_coverage_end));
  const nextAmountDueMinor = Math.max(
    Number(payment.base_amount_due_minor),
    Number(payment.current_amount_due_minor) - Number(payment.period_extension_minor || 0)
  );
  await db.batch([
    db.prepare("UPDATE billing_periods SET ends_at = ?, amount_due_minor = ? WHERE id = ?").bind(nextEndsAt, nextAmountDueMinor, payment.billing_period_id),
    db.prepare("UPDATE subscriptions SET ends_at = ?, version = version + 1, updated_at = ? WHERE id = ? AND ? = 1").bind(nextEndsAt, now, payment.subscription_id, Number(payment.is_current))
  ]);
  return adminDetail(db, userId, now);
}
async function updatePayment(db, actor, body, now) {
  const userId = identifier(body.userId);
  const paymentId = identifier(body.paymentId, "payment");
  await targetUser(db, userId);
  const amountMinor = body.amountMinor;
  if (!Number.isSafeInteger(amountMinor) || amountMinor < 1 || amountMinor > 1e8) {
    throw new AuthError(400, "Enter a payment amount between \xA30.01 and \xA31,000,000.");
  }
  const method = typeof body.method === "string" ? body.method : "";
  if (!PAYMENT_METHODS.has(method)) throw new AuthError(400, "Select a valid payment method.");
  const receivedAt = dateTimestamp(body.receivedOn, "payment date");
  const today = new Date(now);
  const todayStart = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  if (receivedAt > todayStart) throw new AuthError(400, "The payment date cannot be in the future.");
  const reference = typeof body.reference === "string" ? body.reference.trim() : "";
  if (reference.length > 80 || /[\x00-\x1f\x7f]/.test(reference)) {
    throw new AuthError(400, "Keep the payment reference under 80 characters.");
  }
  const payment = await db.prepare(`SELECT p.id FROM payments p
    JOIN billing_periods bp ON bp.id = p.billing_period_id
    JOIN subscriptions s ON s.id = bp.subscription_id
    WHERE p.id = ? AND s.user_id = ? AND p.status = 'confirmed'`).bind(paymentId, userId).first();
  if (!payment) throw new AuthError(404, "That confirmed payment could not be found.");
  if (reference && await db.prepare("SELECT id FROM payments WHERE provider = 'manual' AND provider_payment_id = ? AND id != ?").bind(reference, paymentId).first()) throw new AuthError(409, "That payment reference has already been used.");
  await db.batch([
    db.prepare(`UPDATE payments SET amount_minor = ?, method = ?, received_at = ?, provider_payment_id = ?
      WHERE id = ? AND status = 'confirmed'`).bind(amountMinor, method, receivedAt, reference || null, paymentId),
    db.prepare(`INSERT INTO audit_events(id, actor_id, subject_user_id, action, details_json, created_at)
      VALUES (?, ?, ?, 'billing.payment_updated', ?, ?)`).bind(crypto.randomUUID(), actor.id, userId, JSON.stringify({
      paymentId,
      amountMinor,
      method,
      receivedAt,
      ...reference ? { reference } : {}
    }), now)
  ]);
  return adminDetail(db, userId, now);
}
function errorResponse(error3, headers = {}) {
  return reply(
    { message: error3 instanceof AuthError ? error3.message : "Billing services are temporarily unavailable. Please try again later." },
    error3 instanceof AuthError ? error3.status : 503,
    headers
  );
}
async function billingResponse(request, env2) {
  try {
    if (request.method !== "GET") return reply({ message: "Method not allowed." }, 405, { Allow: "GET" });
    const current = await authenticated(request, env2);
    return reply({ billing: await billingForUser(env2.PORTAL_DB, current.id) });
  } catch (error3) {
    return errorResponse(error3);
  }
}
async function adminBillingResponse(request, env2) {
  const cors = managerCorsHeaders(request);
  try {
    const url = ensureHttps2(request);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (!["GET", "POST"].includes(request.method)) return reply({ message: "Method not allowed." }, 405, { Allow: "GET, POST", ...cors });
    const current = await authenticated(request, env2, true);
    const now = Date.now();
    if (request.method === "GET") return reply(await adminDetail(env2.PORTAL_DB, url.searchParams.get("userId"), now), 200, cors);
    const body = await readBody(request, { allowManagerOrigin: true });
    if (body.action === "save_plan") return reply(await savePlan(env2.PORTAL_DB, current, body, now), 200, cors);
    if (body.action === "record_payment") return reply(await recordPayment(env2.PORTAL_DB, current, body, now), 200, cors);
    if (body.action === "update_payment") return reply(await updatePayment(env2.PORTAL_DB, current, body, now), 200, cors);
    if (body.action === "void_payment") return reply(await voidPayment(env2.PORTAL_DB, current, body, now), 200, cors);
    if (body.action === "save_addons") return reply(await saveAddons(env2.PORTAL_DB, current, body, now), 200, cors);
    if (body.action === "rename_user") return reply(await renameUser(env2.PORTAL_DB, current, body, now), 200, cors);
    if (body.action === "remove_user") return reply(await removeUser(env2.PORTAL_DB, current, body, now), 200, cors);
    if (body.action === "create_demo_users") return reply(await createDemoUsers(env2.PORTAL_DB, current, now), 200, cors);
    if (body.action === "demo_users_status") return reply(await demoUsersStatus(env2.PORTAL_DB, now), 200, cors);
    if (body.action === "set_demo_users_enabled") return reply(await setDemoUsersEnabled(env2.PORTAL_DB, current, body, now), 200, cors);
    throw new AuthError(400, "Select a valid billing action.");
  } catch (error3) {
    return errorResponse(error3, cors);
  }
}
var DAY_MS, ACCESS_STATUSES, PAYMENT_METHODS, DEMO_CUSTOMERS, DEMO_EMAIL_DOMAINS;
var init_billing = __esm({
  "../shared/portal/billing.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_auth();
    init_referrals();
    DAY_MS = 864e5;
    ACCESS_STATUSES = /* @__PURE__ */ new Set(["pending", "enabled", "suspended", "cancelled"]);
    PAYMENT_METHODS = /* @__PURE__ */ new Set(["bank_transfer", "cash", "card", "paypal", "other"]);
    __name(ensureHttps2, "ensureHttps");
    __name(identifier, "identifier");
    __name(dateTimestamp, "dateTimestamp");
    __name(addCalendarMonths, "addCalendarMonths");
    __name(billingRenewalDay, "billingRenewalDay");
    __name(startOfUtcDay, "startOfUtcDay");
    __name(startOfUtcMonth, "startOfUtcMonth");
    __name(missedMonthlyCycles, "missedMonthlyCycles");
    __name(monthlyCyclesCovered, "monthlyCyclesCovered");
    __name(paymentState, "paymentState");
    __name(accruedBillingPeriod, "accruedBillingPeriod");
    __name(mapPayment, "mapPayment");
    __name(addonsForUser, "addonsForUser");
    __name(billingForUser, "billingForUser");
    __name(authenticated, "authenticated");
    __name(targetUser, "targetUser");
    __name(adminDetail, "adminDetail");
    __name(saveAddons, "saveAddons");
    __name(savePlan, "savePlan");
    __name(displayName, "displayName");
    __name(renameUser, "renameUser");
    __name(removeUser, "removeUser");
    DEMO_CUSTOMERS = [
      ["Alex", "alex_1998", "bronze"],
      ["Ben", "benji_92", "bronze"],
      ["Chloe", "chloe_x", "bronze"],
      ["Dan", "dan_1986", "bronze"],
      ["Ellie", "ellie_15", "bronze"],
      ["Finn", "finn_uk", "bronze"],
      ["Georgia", "georgialou", "bronze"],
      ["Harry", "hazzar", "bronze"],
      ["Izzy", "izzy_rose", "bronze"],
      ["Jack", "jackson_1", "bronze"],
      ["Katie", "katieb", "bronze"],
      ["Luke", "lukey_88", "bronze"],
      ["Megan", "megz", "bronze"],
      ["Nathan", "nate_uk", "bronze"],
      ["Ollie", "ollieo", "bronze"],
      ["Poppy", "poppyx", "bronze"],
      ["Ryan", "ryan_91", "bronze"],
      ["Sam", "sammy_uk", "bronze"],
      ["Tom", "tom_1989", "bronze"],
      ["Will", "willg", "bronze"],
      ["Amy", "amyj", "bronze"],
      ["Beth", "beth_uk", "bronze"],
      ["Callum", "cal_90", "bronze"],
      ["Daisy", "daisy_00", "bronze"],
      ["Ethan", "ethanx", "bronze"],
      ["Freya", "freya_m", "bronze"],
      ["Grace", "grace_92", "bronze"],
      ["Holly", "hollyx", "bronze"],
      ["India", "indie_98", "bronze"],
      ["Jamie", "jamie_86", "bronze"],
      ["Kieran", "kieran_1", "bronze"],
      ["Lauren", "laurenm", "bronze"],
      ["Molly", "molly_90", "bronze"],
      ["Noah", "noah_uk", "bronze"],
      ["Olivia", "livvy", "bronze"],
      ["Paige", "paigey", "bronze"],
      ["Riley", "riley_10", "bronze"],
      ["Sophie", "sophs", "bronze"],
      ["Toby", "toby_87", "bronze"],
      ["Willow", "willow_9", "bronze"],
      ["Aiden", "aidy", "gold"],
      ["Brooke", "brookey", "gold"],
      ["Charlie", "charliep", "platinum"],
      ["Ellie-May", "ellie.may", "platinum"],
      ["Georgia-Rose", "georgiarose", "platinum"],
      ["Harry J", "harryj", "platinum"],
      ["Izzy B", "izzyb", "platinum"],
      ["Jack T", "jackt", "platinum"]
    ];
    DEMO_EMAIL_DOMAINS = ["gmail.com", "outlook.com", "yahoo.com", "icloud.com", "proton.me"];
    __name(demoCustomerEmail, "demoCustomerEmail");
    __name(demoAvatarUrl, "demoAvatarUrl");
    __name(createDemoUsers, "createDemoUsers");
    __name(repairDemoProfiles, "repairDemoProfiles");
    __name(demoUsersStatus, "demoUsersStatus");
    __name(setDemoUsersEnabled, "setDemoUsersEnabled");
    __name(recordPayment, "recordPayment");
    __name(voidPayment, "voidPayment");
    __name(updatePayment, "updatePayment");
    __name(errorResponse, "errorResponse");
    __name(billingResponse, "billingResponse");
    __name(adminBillingResponse, "adminBillingResponse");
  }
});

// api/portal/admin/billing.js
async function onRequest({ request, env: env2 }) {
  return adminBillingResponse(request, env2);
}
var init_billing2 = __esm({
  "api/portal/admin/billing.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_billing();
    __name(onRequest, "onRequest");
  }
});

// ../shared/portal/admin-overseerr.js
function text(value, maximum = 254) {
  return typeof value === "string" ? value.trim().slice(0, maximum) : "";
}
function importableUser(value) {
  const overseerrId = Number(value?.id);
  const plexId = typeof value?.plexId === "string" || Number.isSafeInteger(value?.plexId) ? String(value.plexId).trim().slice(0, 120) : "";
  const email = text(value?.email).toLowerCase();
  const username = text(value?.plexUsername || value?.username || value?.displayName, 100);
  const displayName2 = text(value?.displayName || username || email.split("@")[0], 100);
  const avatarUrl = text(value?.avatar || value?.avatarUrl || value?.plexAvatar, 2048);
  return Number.isInteger(overseerrId) && overseerrId > 0 && plexId && emailPattern.test(email) && username && displayName2 ? { overseerrId, plexId, email, username, displayName: displayName2, avatarUrl: /^https:\/\//i.test(avatarUrl) ? avatarUrl : "" } : null;
}
async function allOverseerrUsers(config2, fetcher) {
  const entries = [];
  for (let page2 = 0; page2 < MAX_PAGES; page2 += 1) {
    const skip = page2 * PAGE_SIZE;
    const payload = await overseerrJson(config2, "user", { take: PAGE_SIZE, skip, sort: "created" }, fetcher);
    const results = Array.isArray(payload.results) ? payload.results : [];
    entries.push(...results);
    const total = Number(payload?.pageInfo?.results);
    if (results.length < PAGE_SIZE || Number.isSafeInteger(total) && skip + results.length >= total) break;
  }
  return entries;
}
async function knownUsers(db, entries) {
  if (!entries.length) return /* @__PURE__ */ new Map();
  const plexIds = entries.map((entry) => entry.plexId);
  const marks = plexIds.map(() => "?").join(",");
  const result = await db.prepare(`SELECT p.plex_id, u.email FROM plex_identities p JOIN users u ON u.id = p.user_id WHERE p.plex_id IN (${marks})`).bind(...plexIds).all();
  return new Map((result.results || []).map((row) => [String(row.plex_id), { state: "imported", email: row.email }]));
}
async function importList(request, env2, fetcher) {
  if (!env2.PORTAL_DB) throw new AuthError(503, "Account services are not configured yet. Please try again later.");
  const current = await sessionUser(env2.PORTAL_DB, request);
  if (!current) throw new AuthError(401, "Please sign in to continue.");
  if (!isAdminEmail(current.email)) throw new AuthError(403, "Administrator access is required.");
  const config2 = configuredOverseerr(env2);
  const users = [...new Map((await allOverseerrUsers(config2, fetcher)).map(importableUser).filter(Boolean).map((entry) => [entry.plexId, entry])).values()];
  const known = await knownUsers(env2.PORTAL_DB, users);
  return { current, users: users.map((entry) => ({ ...entry, status: known.get(entry.plexId)?.state || "available" })) };
}
async function adminOverseerrUsersResponse(request, env2, fetcher = fetch) {
  const cors = managerCorsHeaders(request);
  try {
    const url = new URL(request.url);
    if (url.protocol !== "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) throw new AuthError(400, "Account access requires HTTPS.");
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method === "GET") {
      const data = await importList(request, env2, fetcher);
      return reply({ users: data.users }, 200, cors);
    }
    if (request.method !== "POST") return reply({ message: "Method not allowed." }, 405, { Allow: "GET, POST", ...cors });
    const body = await readBody(request, { allowManagerOrigin: true });
    if (body.action !== "import_users" || !Array.isArray(body.userIds) || body.userIds.length < 1 || body.userIds.length > 100 || body.userIds.some((id) => !Number.isInteger(id) || id < 1)) throw new AuthError(400, "Choose at least one valid Overseerr user.");
    const { current, users } = await importList(request, env2, fetcher);
    const wanted = new Set(body.userIds);
    const selected = users.filter((entry) => wanted.has(entry.overseerrId));
    if (!selected.length) throw new AuthError(400, "Those users are no longer available to import.");
    const avatarSupported = await plexAvatarColumnAvailable(env2.PORTAL_DB);
    const now = Date.now();
    const imported = [];
    const skipped = [];
    for (const entry of selected) {
      if (entry.status === "imported") {
        skipped.push({ overseerrId: entry.overseerrId, reason: "Already imported" });
        continue;
      }
      const emailOwner = await env2.PORTAL_DB.prepare("SELECT id FROM users WHERE email = ?").bind(entry.email).first();
      if (emailOwner) {
        skipped.push({ overseerrId: entry.overseerrId, reason: "Email already belongs to a portal account" });
        continue;
      }
      const id = crypto.randomUUID();
      const statements = [
        env2.PORTAL_DB.prepare("INSERT INTO users(id, email, display_name, role, account_status, created_at, updated_at) VALUES (?, ?, ?, 'user', 'enabled', ?, ?)").bind(id, entry.email, entry.displayName, now, now),
        avatarSupported ? env2.PORTAL_DB.prepare("INSERT INTO plex_identities(plex_id, user_id, username, linked_at, avatar_url) VALUES (?, ?, ?, ?, ?)").bind(entry.plexId, id, entry.username, now, entry.avatarUrl || null) : env2.PORTAL_DB.prepare("INSERT INTO plex_identities(plex_id, user_id, username, linked_at) VALUES (?, ?, ?, ?)").bind(entry.plexId, id, entry.username, now),
        env2.PORTAL_DB.prepare("INSERT INTO audit_events(id, actor_id, subject_user_id, action, details_json, created_at) VALUES (?, ?, ?, ?, ?, ?)").bind(crypto.randomUUID(), current.id, id, "admin.overseerr_user_imported", JSON.stringify({ overseerrId: entry.overseerrId, plexId: entry.plexId }), now)
      ];
      try {
        await env2.PORTAL_DB.batch(statements);
        imported.push({ overseerrId: entry.overseerrId, id, displayName: entry.displayName });
      } catch {
        skipped.push({ overseerrId: entry.overseerrId, reason: "Could not import this user" });
      }
    }
    return reply({ imported, skipped }, 200, cors);
  } catch (error3) {
    if (!(error3 instanceof AuthError)) console.error(JSON.stringify({ event: "admin_overseerr_import_error", errorType: error3?.name || "UnknownError" }));
    return reply({ message: error3 instanceof AuthError ? error3.message : "Overseerr users are temporarily unavailable. Please try again later." }, error3 instanceof AuthError ? error3.status : 503, cors);
  }
}
var PAGE_SIZE, MAX_PAGES, emailPattern;
var init_admin_overseerr = __esm({
  "../shared/portal/admin-overseerr.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_auth();
    init_overseerr();
    PAGE_SIZE = 100;
    MAX_PAGES = 20;
    emailPattern = /^[^\s@\x00-\x1f\x7f]+@[^\s@\x00-\x1f\x7f]+\.[^\s@\x00-\x1f\x7f]+$/;
    __name(text, "text");
    __name(importableUser, "importableUser");
    __name(allOverseerrUsers, "allOverseerrUsers");
    __name(knownUsers, "knownUsers");
    __name(importList, "importList");
    __name(adminOverseerrUsersResponse, "adminOverseerrUsersResponse");
  }
});

// api/portal/admin/overseerr-users.js
async function onRequest2({ request, env: env2 }) {
  return adminOverseerrUsersResponse(request, env2);
}
var init_overseerr_users = __esm({
  "api/portal/admin/overseerr-users.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_admin_overseerr();
    __name(onRequest2, "onRequest");
  }
});

// api/portal/admin/referrals.js
async function onRequest3({ request, env: env2 }) {
  return adminReferralsResponse(request, env2);
}
var init_referrals2 = __esm({
  "api/portal/admin/referrals.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_referrals();
    __name(onRequest3, "onRequest");
  }
});

// api/portal/admin/request-credits.js
async function onRequest4({ request, env: env2 }) {
  return adminRequestCreditsResponse(request, env2);
}
var init_request_credits = __esm({
  "api/portal/admin/request-credits.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_overseerr();
    __name(onRequest4, "onRequest");
  }
});

// ../shared/portal/admin.js
function adminUser(row, now) {
  const signInMethods = [];
  if (row.has_password) signInMethods.push("Email");
  if (row.plex_username) signInMethods.push("Plex");
  return {
    id: row.id,
    displayName: row.display_name,
    email: row.email,
    isAdmin: isAdminEmail(row.email),
    accountStatus: row.account_status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    signInMethods,
    ...row.plex_username ? { plexUsername: row.plex_username } : {},
    ...row.referrer_code ? { referredBy: {
      code: row.referrer_code,
      displayName: row.referrer_name,
      status: row.referral_status,
      orderId: row.referral_order_id || null
    } } : {},
    plexAvatarUrl: `/api/portal/avatar?userId=${encodeURIComponent(row.id)}`,
    ...row.plex_avatar_url ? { plexProfileAvatarUrl: row.plex_avatar_url } : {},
    subscription: row.tier_name ? {
      tier: row.tier_name,
      status: row.subscription_status,
      startsAt: row.starts_at,
      endsAt: row.ends_at,
      monthlyPriceMinor: Number(row.monthly_price_minor),
      currency: row.subscription_currency
    } : null,
    billing: row.billing_period_id ? (() => {
      const period = accruedBillingPeriod({
        id: row.billing_period_id,
        status: "open",
        starts_at: row.billing_starts_at,
        ends_at: row.billing_ends_at,
        base_ends_at: row.billing_first_due_at,
        amount_due_minor: row.amount_due_minor,
        monthly_price_minor: row.billing_monthly_price_minor,
        confirmed_minor: row.confirmed_minor,
        pending_minor: row.pending_minor
      }, now);
      const demoPayment = row.subscription_provider === "demo_seed";
      return {
        status: demoPayment ? "paid" : period.paymentStatus,
        ...demoPayment ? { demo: true } : {},
        nextDueAt: period.endsAt,
        amountDueMinor: period.amountDueMinor,
        outstandingMinor: demoPayment ? 0 : period.outstandingMinor,
        missedCycles: demoPayment ? 0 : period.missedCycles,
        monthsDue: demoPayment ? 1 : period.monthsDue,
        currency: row.billing_currency
      };
    })() : null
  };
}
async function adminUsersResponse(request, env2) {
  const cors = managerCorsHeaders(request);
  try {
    const url = new URL(request.url);
    if (url.protocol !== "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) {
      throw new AuthError(400, "Account access requires HTTPS.");
    }
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "GET") return reply({ message: "Method not allowed." }, 405, { Allow: "GET", ...cors });
    if (!env2.PORTAL_DB) throw new AuthError(503, "Account services are not configured yet. Please try again later.");
    const current = await sessionUser(env2.PORTAL_DB, request);
    if (!current) throw new AuthError(401, "Please sign in to continue.");
    if (!isAdminEmail(current.email)) throw new AuthError(403, "Administrator access is required.");
    const avatarSelect = await plexAvatarColumnAvailable(env2.PORTAL_DB) ? "p.avatar_url AS plex_avatar_url" : "NULL AS plex_avatar_url";
    const result = await env2.PORTAL_DB.prepare(`SELECT
      u.id, u.email, u.display_name, u.account_status, u.created_at, u.updated_at,
      CASE WHEN c.user_id IS NULL THEN 0 ELSE 1 END AS has_password,
      p.username AS plex_username, ${avatarSelect},
      referrer.display_name AS referrer_name, rc.code AS referrer_code,
      r.status AS referral_status, r.order_id AS referral_order_id,
      s.access_status AS subscription_status, s.starts_at, s.ends_at, s.provider AS subscription_provider,
      t.name AS tier_name, t.monthly_price_minor, t.currency AS subscription_currency,
      bp.id AS billing_period_id, bp.starts_at AS billing_starts_at, bp.ends_at AS billing_ends_at, bp.base_ends_at AS billing_first_due_at,
      bp.amount_due_minor, COALESCE(bp.base_amount_due_minor, bp.amount_due_minor) AS billing_monthly_price_minor,
      bp.currency AS billing_currency,
      COALESCE(pt.confirmed_minor, 0) AS confirmed_minor,
      COALESCE(pt.pending_minor, 0) AS pending_minor
      FROM users u
      LEFT JOIN password_credentials c ON c.user_id = u.id
      LEFT JOIN plex_identities p ON p.user_id = u.id
      LEFT JOIN referrals r ON r.referred_user_id = u.id
      LEFT JOIN users referrer ON referrer.id = r.referrer_user_id
      LEFT JOIN referral_codes rc ON rc.user_id = r.referrer_user_id
      LEFT JOIN subscriptions s ON s.user_id = u.id
      LEFT JOIN subscription_tiers t ON t.id = s.tier_id
      LEFT JOIN billing_periods bp ON bp.subscription_id = s.id AND bp.status = 'open'
        AND bp.starts_at = s.starts_at AND bp.ends_at = s.ends_at
      LEFT JOIN (
        SELECT billing_period_id,
          SUM(CASE WHEN status = 'confirmed' THEN amount_minor ELSE 0 END) AS confirmed_minor,
          SUM(CASE WHEN status = 'pending' THEN amount_minor ELSE 0 END) AS pending_minor
        FROM payments GROUP BY billing_period_id
      ) pt ON pt.billing_period_id = bp.id
      ORDER BY u.created_at DESC, u.email ASC`).all();
    const now = Date.now();
    const users = (result.results || []).map((row) => adminUser(row, now));
    return reply({
      users,
      summary: {
        total: users.length,
        enabled: users.filter((user) => user.accountStatus === "enabled").length,
        disabled: users.filter((user) => user.accountStatus === "disabled").length,
        subscribed: users.filter((user) => user.subscription).length,
        overdue: users.filter((user) => user.billing?.status === "overdue").length
      }
    }, 200, cors);
  } catch (error3) {
    return reply(
      { message: error3 instanceof AuthError ? error3.message : "Account services are temporarily unavailable. Please try again later." },
      error3 instanceof AuthError ? error3.status : 503,
      cors
    );
  }
}
var init_admin = __esm({
  "../shared/portal/admin.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_auth();
    init_billing();
    __name(adminUser, "adminUser");
    __name(adminUsersResponse, "adminUsersResponse");
  }
});

// api/portal/admin/users.js
async function onRequest5({ request, env: env2 }) {
  return adminUsersResponse(request, env2);
}
var init_users = __esm({
  "api/portal/admin/users.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_admin();
    __name(onRequest5, "onRequest");
  }
});

// api/portal/auth/[action].js
async function onRequest6({ request, env: env2, params }) {
  return authResponse(request, env2, params.action);
}
var init_action = __esm({
  "api/portal/auth/[action].js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_auth();
    __name(onRequest6, "onRequest");
  }
});

// ../shared/portal/plex-auth.js
function stateName(request) {
  return new URL(request.url).protocol === "https:" ? "__Host-plexpoint_plex" : "plexpoint_local_plex";
}
function stateCookie(request, state, seconds = MAX_AGE) {
  const secure = new URL(request.url).protocol === "https:";
  return `${stateName(request)}=${state}; Path=/; HttpOnly; SameSite=${secure ? "None" : "Lax"}; Max-Age=${seconds}${secure ? "; Secure" : ""}`;
}
function readState(request) {
  const prefix = `${stateName(request)}=`;
  const values = (request.headers.get("Cookie") || "").split(";").map((part) => part.trim()).filter((part) => part.startsWith(prefix));
  const value = values.length === 1 ? values[0].slice(prefix.length) : "";
  return /^[a-f0-9]{64}$/.test(value) ? value : null;
}
function expired() {
  return new AuthError(410, "This Plex sign-in has expired or was cancelled. Please start again.");
}
async function plexRequest(fetcher, path, clientId, { method = "GET", token, body } = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8e3);
  try {
    const response = await fetcher(`https://plex.tv/api/v2/${path}`, {
      // Workers does not implement redirect:"error". Manual mode preserves the
      // no-redirect boundary and lets the status check below reject every 3xx.
      method,
      redirect: "manual",
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        "X-Plex-Product": "PlexPoint",
        "X-Plex-Version": "1.0",
        "X-Plex-Client-Identifier": clientId,
        ...token ? { "X-Plex-Token": token } : {},
        ...body ? { "Content-Type": "application/x-www-form-urlencoded" } : {}
      },
      ...body ? { body } : {}
    });
    if (response.status === 404 || response.status === 410) throw expired();
    if (!response.ok) throw new AuthError(502, "Plex could not complete sign-in. Please try again shortly.");
    return await response.json();
  } catch (error3) {
    if (error3 instanceof AuthError) throw error3;
    console.error(JSON.stringify({
      event: "plex_auth_upstream_error",
      errorType: error3 instanceof Error ? error3.name : typeof error3,
      causeCode: typeof error3?.cause?.code === "string" ? error3.cause.code : void 0
    }));
    throw new AuthError(502, "Plex is not responding. Please try again shortly.");
  } finally {
    clearTimeout(timeout);
  }
}
function returnUrl(request, body) {
  if (typeof body?.returnTo === "string") {
    try {
      const candidate = new URL(body.returnTo);
      if (isManagerOrigin(candidate.origin) && candidate.pathname === "/" && !candidate.username && !candidate.password) {
        candidate.searchParams.set("plex", "return");
        candidate.hash = "";
        return candidate;
      }
    } catch {
    }
  }
  return new URL("/account/?plex=return#account", request.url);
}
function managerReturnUrl(request, body) {
  if (typeof body?.returnTo !== "string") return null;
  try {
    const candidate = new URL(body.returnTo);
    if (isManagerOrigin(candidate.origin) && candidate.pathname === "/" && !candidate.username && !candidate.password) return candidate;
  } catch {
  }
  return null;
}
async function start(request, db, fetcher, body) {
  const now = Date.now();
  await rateLimit(db, request, "plex-start", null, now);
  const current = await sessionUser(db, request, now);
  const clientId = crypto.randomUUID();
  const pin = await plexRequest(fetcher, "pins", clientId, { method: "POST", body: "strong=true" });
  if (!Number.isSafeInteger(pin.id) || pin.id < 1 || typeof pin.code !== "string" || !/^[a-zA-Z0-9_-]{4,128}$/.test(pin.code) || !Number.isFinite(pin.expiresIn) || pin.expiresIn <= 0) {
    throw new AuthError(502, "Plex returned an invalid sign-in request. Please try again.");
  }
  const seconds = Math.max(1, Math.min(MAX_AGE, Math.floor(pin.expiresIn)));
  const expiresAt = now + seconds * 1e3;
  const state = randomHex(32);
  const previous = readState(request);
  await db.batch([
    db.prepare("DELETE FROM plex_login_attempts WHERE expires_at <= ? OR state_hash = ?").bind(now, previous ? await digest(previous) : ""),
    db.prepare(`INSERT INTO plex_login_attempts(state_hash, pin_id, pin_code, client_id, user_id, session_hash, expires_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)`).bind(
      await digest(state),
      pin.id,
      pin.code,
      clientId,
      current?.id || null,
      current ? await digest(readToken(request)) : null,
      expiresAt
    )
  ]);
  const managerReturn = managerReturnUrl(request, body);
  const forward = managerReturn ? new URL(`/api/portal/plex/return?returnTo=${encodeURIComponent(managerReturn.href)}`, request.url) : returnUrl(request, body);
  const query = new URLSearchParams({ clientID: clientId, code: pin.code, "context[device][product]": "PlexPoint", forwardUrl: forward.href });
  return reply(
    { authorizationUrl: `https://app.plex.tv/auth#?${query}`, expiresAt },
    200,
    { "Set-Cookie": stateCookie(request, state, seconds) }
  );
}
function profileIdentity(profile3) {
  const id = String(profile3.id ?? "");
  const username = typeof profile3.username === "string" ? profile3.username.trim() : "";
  const email = typeof profile3.email === "string" ? profile3.email.trim().toLowerCase() : "";
  if (!/^[1-9][0-9]{0,19}$/.test(id) || !username || username.length > 100 || /[\x00-\x1f\x7f]/.test(username)) {
    throw new AuthError(502, "Plex did not return a valid account identity.");
  }
  let avatarUrl = "";
  if (typeof profile3.thumb === "string" && profile3.thumb.length <= 2048) {
    try {
      const candidate = new URL(profile3.thumb);
      if (candidate.protocol === "https:" && !candidate.username && !candidate.password) avatarUrl = candidate.href;
    } catch {
    }
  }
  return { id, username, email, avatarUrl };
}
async function complete(request, db, fetcher, { handoff = false } = {}) {
  const state = readState(request);
  if (!state) throw expired();
  const stateHash = await digest(state);
  const now = Date.now();
  const attempt = await db.prepare("SELECT * FROM plex_login_attempts WHERE state_hash = ? AND expires_at > ?").bind(stateHash, now).first();
  if (!attempt) throw expired();
  const current = await sessionUser(db, request, now);
  if (attempt.user_id ? !current || current.id !== attempt.user_id || await digest(readToken(request)) !== attempt.session_hash : Boolean(current)) {
    throw new AuthError(409, "Your portal session changed during Plex sign-in. Please start again.");
  }
  const poll = await db.prepare("UPDATE plex_login_attempts SET last_poll_at = ? WHERE state_hash = ? AND last_poll_at <= ? RETURNING state_hash").bind(now, stateHash, now - 2e3).first();
  if (!poll) return reply({ pending: true }, 202, { "Retry-After": "2" });
  const pin = await plexRequest(fetcher, `pins/${attempt.pin_id}?code=${encodeURIComponent(attempt.pin_code)}`, attempt.client_id);
  if (pin.id !== attempt.pin_id || pin.code !== attempt.pin_code) throw new AuthError(502, "Plex returned a different sign-in request. Please start again.");
  if (!pin.authToken) return reply({ pending: true }, 202, { "Retry-After": "2" });
  if (typeof pin.authToken !== "string" || pin.authToken.length > 2048) throw new AuthError(502, "Plex returned an invalid authorization.");
  const profile3 = profileIdentity(await plexRequest(fetcher, "user", attempt.client_id, { token: pin.authToken }));
  const linked = await db.prepare(`SELECT u.id, u.email, u.display_name, u.created_at, u.account_status
    FROM plex_identities p JOIN users u ON u.id = p.user_id WHERE p.plex_id = ?`).bind(profile3.id).first();
  if (linked?.account_status === "disabled") throw new AuthError(403, "This portal account is disabled. Please contact support.");
  if (current && linked && current.id !== linked.id) throw new AuthError(409, "That Plex account is already connected to another portal account.");
  const existingIdentity = current ? await db.prepare("SELECT plex_id FROM plex_identities WHERE user_id = ?").bind(current.id).first() : null;
  if (existingIdentity && existingIdentity.plex_id !== profile3.id) throw new AuthError(409, "Your portal account already has a different Plex account connected.");
  if (!current && !linked) {
    if (profile3.email.length > 254 || !/^[^\s@\x00-\x1f\x7f]+@[^\s@\x00-\x1f\x7f]+\.[^\s@\x00-\x1f\x7f]+$/.test(profile3.email)) {
      throw new AuthError(400, "Add an email address to your Plex account before signing in here.");
    }
    if (await db.prepare("SELECT id FROM users WHERE email = ?").bind(profile3.email).first()) {
      throw new AuthError(409, "A portal account already uses this email. Sign in with your portal password, then choose Connect Plex.");
    }
  }
  const consumed = await db.prepare("DELETE FROM plex_login_attempts WHERE state_hash = ? AND expires_at > ? RETURNING state_hash").bind(stateHash, Date.now()).first();
  if (!consumed) throw expired();
  const row = current || linked || { id: crypto.randomUUID(), email: profile3.email, display_name: profile3.username, created_at: now };
  const session = await sessionStatements(db, request, row.id, now);
  const avatarSupported = await plexAvatarColumnAvailable(db);
  const statements = [];
  const isNewAccount = !current && !linked;
  if (isNewAccount) {
    statements.push(db.prepare("INSERT INTO users(id, email, display_name, role, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)").bind(row.id, row.email, row.display_name, isAdminEmail(row.email) ? "admin" : "user", now, now));
    statements.push(...await newAccountReferralStatements(
      db,
      request,
      { id: row.id, displayName: row.display_name },
      now
    ));
  }
  if (!linked) statements.push(avatarSupported ? db.prepare("INSERT INTO plex_identities(plex_id, user_id, username, linked_at, avatar_url) VALUES (?, ?, ?, ?, ?)").bind(profile3.id, row.id, profile3.username, now, profile3.avatarUrl || null) : db.prepare("INSERT INTO plex_identities(plex_id, user_id, username, linked_at) VALUES (?, ?, ?, ?)").bind(profile3.id, row.id, profile3.username, now));
  else statements.push(avatarSupported ? db.prepare("UPDATE plex_identities SET username = ?, avatar_url = ? WHERE plex_id = ?").bind(profile3.username, profile3.avatarUrl || null, profile3.id) : db.prepare("UPDATE plex_identities SET username = ? WHERE plex_id = ?").bind(profile3.username, profile3.id));
  try {
    await db.batch([...statements, ...session.statements]);
  } catch {
    throw new AuthError(409, "The account could not be connected. Please start sign-in again or contact support.");
  }
  const response = reply(
    { user: publicUser({ ...row, plex_username: profile3.username, plex_avatar_url: profile3.avatarUrl }, true), ...handoff ? { managerSession: session.token } : {} },
    200,
    { "Set-Cookie": sessionCookie(request, session.token) }
  );
  response.headers.append("Set-Cookie", stateCookie(request, "", 0));
  if (isNewAccount && readReferralCode(request)) response.headers.append("Set-Cookie", referralCookie(request, "", 0));
  return response;
}
async function plexAuthResponse(request, env2, action, fetcher = fetch) {
  const cors = managerCorsHeaders(request);
  try {
    const url = new URL(request.url);
    if (url.protocol !== "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) throw new AuthError(400, "Account access requires HTTPS.");
    if (!env2.PORTAL_DB) throw new AuthError(503, "Account services are not configured yet. Please try again later.");
    const requestedReturn = url.searchParams.get("returnTo") || "";
    if (action === "start" && request.method === "GET" && managerReturnUrl(request, { returnTo: requestedReturn })) {
      const result = await start(request, env2.PORTAL_DB, fetcher, { returnTo: requestedReturn });
      const data = await result.clone().json();
      return new Response(null, { status: 302, headers: { Location: data.authorizationUrl, "Set-Cookie": result.headers.get("Set-Cookie"), "Cache-Control": "no-store" } });
    }
    if (action === "return" && request.method === "GET") {
      const destination = managerReturnUrl(request, { returnTo: url.searchParams.get("returnTo") || "" });
      if (!destination) throw new AuthError(400, "Invalid manager return address.");
      const completed = await complete(request, env2.PORTAL_DB, fetcher, { handoff: true });
      const data = await completed.clone().json();
      destination.hash = `manager_session=${data.managerSession}`;
      return new Response(null, { status: 302, headers: { Location: destination.href, "Set-Cookie": completed.headers.get("Set-Cookie"), "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } });
    }
    if (!["start", "complete", "cancel"].includes(action)) throw new AuthError(404, "Not found.");
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return reply({ message: "Method not allowed." }, 405, { Allow: "POST", ...cors });
    const body = await readBody(request, { allowManagerOrigin: true });
    if (action === "start") return withHeaders(await start(request, env2.PORTAL_DB, fetcher, body), cors);
    if (action === "complete") return withHeaders(await complete(request, env2.PORTAL_DB, fetcher), cors);
    const state = readState(request);
    if (state) await env2.PORTAL_DB.prepare("DELETE FROM plex_login_attempts WHERE state_hash = ?").bind(await digest(state)).run();
    return reply({ cancelled: true }, 200, { "Set-Cookie": stateCookie(request, "", 0), ...cors });
  } catch (error3) {
    return reply(
      { message: error3 instanceof AuthError ? error3.message : "Plex sign-in is temporarily unavailable. Please try again later." },
      error3 instanceof AuthError ? error3.status : 503,
      { ...error3.status === 429 ? { "Retry-After": "900" } : {}, ...cors }
    );
  }
}
var MAX_AGE;
var init_plex_auth = __esm({
  "../shared/portal/plex-auth.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_auth();
    init_referral_core();
    MAX_AGE = 600;
    __name(stateName, "stateName");
    __name(stateCookie, "stateCookie");
    __name(readState, "readState");
    __name(expired, "expired");
    __name(plexRequest, "plexRequest");
    __name(returnUrl, "returnUrl");
    __name(managerReturnUrl, "managerReturnUrl");
    __name(start, "start");
    __name(profileIdentity, "profileIdentity");
    __name(complete, "complete");
    __name(plexAuthResponse, "plexAuthResponse");
  }
});

// api/portal/plex/[action].js
async function onRequest7({ request, env: env2, params }) {
  return plexAuthResponse(request, env2, params.action);
}
var init_action2 = __esm({
  "api/portal/plex/[action].js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_plex_auth();
    __name(onRequest7, "onRequest");
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/util.js
var require_util = __commonJS({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/util.js"(exports) {
    "use strict";
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var nameStartChar = ":A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD";
    var nameChar = nameStartChar + "\\-.\\d\\u00B7\\u0300-\\u036F\\u203F-\\u2040";
    var nameRegexp = "[" + nameStartChar + "][" + nameChar + "]*";
    var regexName = new RegExp("^" + nameRegexp + "$");
    var getAllMatches = /* @__PURE__ */ __name(function(string, regex) {
      const matches = [];
      let match2 = regex.exec(string);
      while (match2) {
        const allmatches = [];
        allmatches.startIndex = regex.lastIndex - match2[0].length;
        const len = match2.length;
        for (let index = 0; index < len; index++) {
          allmatches.push(match2[index]);
        }
        matches.push(allmatches);
        match2 = regex.exec(string);
      }
      return matches;
    }, "getAllMatches");
    var isName = /* @__PURE__ */ __name(function(string) {
      const match2 = regexName.exec(string);
      return !(match2 === null || typeof match2 === "undefined");
    }, "isName");
    exports.isExist = function(v) {
      return typeof v !== "undefined";
    };
    exports.isEmptyObject = function(obj) {
      return Object.keys(obj).length === 0;
    };
    exports.merge = function(target, a, arrayMode) {
      if (a) {
        const keys = Object.keys(a);
        const len = keys.length;
        for (let i = 0; i < len; i++) {
          if (arrayMode === "strict") {
            target[keys[i]] = [a[keys[i]]];
          } else {
            target[keys[i]] = a[keys[i]];
          }
        }
      }
    };
    exports.getValue = function(v) {
      if (exports.isExist(v)) {
        return v;
      } else {
        return "";
      }
    };
    var DANGEROUS_PROPERTY_NAMES = [
      // '__proto__',
      // 'constructor',
      // 'prototype',
      "hasOwnProperty",
      "toString",
      "valueOf",
      "__defineGetter__",
      "__defineSetter__",
      "__lookupGetter__",
      "__lookupSetter__"
    ];
    var criticalProperties = ["__proto__", "constructor", "prototype"];
    exports.isName = isName;
    exports.getAllMatches = getAllMatches;
    exports.nameRegexp = nameRegexp;
    exports.DANGEROUS_PROPERTY_NAMES = DANGEROUS_PROPERTY_NAMES;
    exports.criticalProperties = criticalProperties;
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/validator.js
var require_validator = __commonJS({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/validator.js"(exports) {
    "use strict";
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var util = require_util();
    var defaultOptions = {
      allowBooleanAttributes: false,
      //A tag can have attributes without any value
      unpairedTags: []
    };
    exports.validate = function(xmlData, options) {
      options = Object.assign({}, defaultOptions, options);
      const tags = [];
      let tagFound = false;
      let reachedRoot = false;
      if (xmlData[0] === "\uFEFF") {
        xmlData = xmlData.substr(1);
      }
      for (let i = 0; i < xmlData.length; i++) {
        if (xmlData[i] === "<" && xmlData[i + 1] === "?") {
          i += 2;
          i = readPI(xmlData, i);
          if (i.err) return i;
        } else if (xmlData[i] === "<") {
          let tagStartPos = i;
          i++;
          if (xmlData[i] === "!") {
            i = readCommentAndCDATA(xmlData, i);
            continue;
          } else {
            let closingTag = false;
            if (xmlData[i] === "/") {
              closingTag = true;
              i++;
            }
            let tagName = "";
            for (; i < xmlData.length && xmlData[i] !== ">" && xmlData[i] !== " " && xmlData[i] !== "	" && xmlData[i] !== "\n" && xmlData[i] !== "\r"; i++) {
              tagName += xmlData[i];
            }
            tagName = tagName.trim();
            if (tagName[tagName.length - 1] === "/") {
              tagName = tagName.substring(0, tagName.length - 1);
              i--;
            }
            if (!validateTagName(tagName)) {
              let msg;
              if (tagName.trim().length === 0) {
                msg = "Invalid space after '<'.";
              } else {
                msg = "Tag '" + tagName + "' is an invalid name.";
              }
              return getErrorObject("InvalidTag", msg, getLineNumberForPosition(xmlData, i));
            }
            const result = readAttributeStr(xmlData, i);
            if (result === false) {
              return getErrorObject("InvalidAttr", "Attributes for '" + tagName + "' have open quote.", getLineNumberForPosition(xmlData, i));
            }
            let attrStr = result.value;
            i = result.index;
            if (attrStr[attrStr.length - 1] === "/") {
              const attrStrStart = i - attrStr.length;
              attrStr = attrStr.substring(0, attrStr.length - 1);
              const isValid = validateAttributeString(attrStr, options);
              if (isValid === true) {
                tagFound = true;
              } else {
                return getErrorObject(isValid.err.code, isValid.err.msg, getLineNumberForPosition(xmlData, attrStrStart + isValid.err.line));
              }
            } else if (closingTag) {
              if (!result.tagClosed) {
                return getErrorObject("InvalidTag", "Closing tag '" + tagName + "' doesn't have proper closing.", getLineNumberForPosition(xmlData, i));
              } else if (attrStr.trim().length > 0) {
                return getErrorObject("InvalidTag", "Closing tag '" + tagName + "' can't have attributes or invalid starting.", getLineNumberForPosition(xmlData, tagStartPos));
              } else if (tags.length === 0) {
                return getErrorObject("InvalidTag", "Closing tag '" + tagName + "' has not been opened.", getLineNumberForPosition(xmlData, tagStartPos));
              } else {
                const otg = tags.pop();
                if (tagName !== otg.tagName) {
                  let openPos = getLineNumberForPosition(xmlData, otg.tagStartPos);
                  return getErrorObject(
                    "InvalidTag",
                    "Expected closing tag '" + otg.tagName + "' (opened in line " + openPos.line + ", col " + openPos.col + ") instead of closing tag '" + tagName + "'.",
                    getLineNumberForPosition(xmlData, tagStartPos)
                  );
                }
                if (tags.length == 0) {
                  reachedRoot = true;
                }
              }
            } else {
              const isValid = validateAttributeString(attrStr, options);
              if (isValid !== true) {
                return getErrorObject(isValid.err.code, isValid.err.msg, getLineNumberForPosition(xmlData, i - attrStr.length + isValid.err.line));
              }
              if (reachedRoot === true) {
                return getErrorObject("InvalidXml", "Multiple possible root nodes found.", getLineNumberForPosition(xmlData, i));
              } else if (options.unpairedTags.indexOf(tagName) !== -1) {
              } else {
                tags.push({ tagName, tagStartPos });
              }
              tagFound = true;
            }
            for (i++; i < xmlData.length; i++) {
              if (xmlData[i] === "<") {
                if (xmlData[i + 1] === "!") {
                  i++;
                  i = readCommentAndCDATA(xmlData, i);
                  continue;
                } else if (xmlData[i + 1] === "?") {
                  i = readPI(xmlData, ++i);
                  if (i.err) return i;
                } else {
                  break;
                }
              } else if (xmlData[i] === "&") {
                const afterAmp = validateAmpersand(xmlData, i);
                if (afterAmp == -1)
                  return getErrorObject("InvalidChar", "char '&' is not expected.", getLineNumberForPosition(xmlData, i));
                i = afterAmp;
              } else {
                if (reachedRoot === true && !isWhiteSpace(xmlData[i])) {
                  return getErrorObject("InvalidXml", "Extra text at the end", getLineNumberForPosition(xmlData, i));
                }
              }
            }
            if (xmlData[i] === "<") {
              i--;
            }
          }
        } else {
          if (isWhiteSpace(xmlData[i])) {
            continue;
          }
          return getErrorObject("InvalidChar", "char '" + xmlData[i] + "' is not expected.", getLineNumberForPosition(xmlData, i));
        }
      }
      if (!tagFound) {
        return getErrorObject("InvalidXml", "Start tag expected.", 1);
      } else if (tags.length == 1) {
        return getErrorObject("InvalidTag", "Unclosed tag '" + tags[0].tagName + "'.", getLineNumberForPosition(xmlData, tags[0].tagStartPos));
      } else if (tags.length > 0) {
        return getErrorObject("InvalidXml", "Invalid '" + JSON.stringify(tags.map((t) => t.tagName), null, 4).replace(/\r?\n/g, "") + "' found.", { line: 1, col: 1 });
      }
      return true;
    };
    function isWhiteSpace(char) {
      return char === " " || char === "	" || char === "\n" || char === "\r";
    }
    __name(isWhiteSpace, "isWhiteSpace");
    function readPI(xmlData, i) {
      const start2 = i;
      for (; i < xmlData.length; i++) {
        if (xmlData[i] == "?" || xmlData[i] == " ") {
          const tagname = xmlData.substr(start2, i - start2);
          if (i > 5 && tagname === "xml") {
            return getErrorObject("InvalidXml", "XML declaration allowed only at the start of the document.", getLineNumberForPosition(xmlData, i));
          } else if (xmlData[i] == "?" && xmlData[i + 1] == ">") {
            i++;
            break;
          } else {
            continue;
          }
        }
      }
      return i;
    }
    __name(readPI, "readPI");
    function readCommentAndCDATA(xmlData, i) {
      if (xmlData.length > i + 5 && xmlData[i + 1] === "-" && xmlData[i + 2] === "-") {
        for (i += 3; i < xmlData.length; i++) {
          if (xmlData[i] === "-" && xmlData[i + 1] === "-" && xmlData[i + 2] === ">") {
            i += 2;
            break;
          }
        }
      } else if (xmlData.length > i + 8 && xmlData[i + 1] === "D" && xmlData[i + 2] === "O" && xmlData[i + 3] === "C" && xmlData[i + 4] === "T" && xmlData[i + 5] === "Y" && xmlData[i + 6] === "P" && xmlData[i + 7] === "E") {
        let angleBracketsCount = 1;
        for (i += 8; i < xmlData.length; i++) {
          if (xmlData[i] === "<") {
            angleBracketsCount++;
          } else if (xmlData[i] === ">") {
            angleBracketsCount--;
            if (angleBracketsCount === 0) {
              break;
            }
          }
        }
      } else if (xmlData.length > i + 9 && xmlData[i + 1] === "[" && xmlData[i + 2] === "C" && xmlData[i + 3] === "D" && xmlData[i + 4] === "A" && xmlData[i + 5] === "T" && xmlData[i + 6] === "A" && xmlData[i + 7] === "[") {
        for (i += 8; i < xmlData.length; i++) {
          if (xmlData[i] === "]" && xmlData[i + 1] === "]" && xmlData[i + 2] === ">") {
            i += 2;
            break;
          }
        }
      }
      return i;
    }
    __name(readCommentAndCDATA, "readCommentAndCDATA");
    var doubleQuote = '"';
    var singleQuote = "'";
    function readAttributeStr(xmlData, i) {
      let attrStr = "";
      let startChar = "";
      let tagClosed = false;
      for (; i < xmlData.length; i++) {
        if (xmlData[i] === doubleQuote || xmlData[i] === singleQuote) {
          if (startChar === "") {
            startChar = xmlData[i];
          } else if (startChar !== xmlData[i]) {
          } else {
            startChar = "";
          }
        } else if (xmlData[i] === ">") {
          if (startChar === "") {
            tagClosed = true;
            break;
          }
        }
        attrStr += xmlData[i];
      }
      if (startChar !== "") {
        return false;
      }
      return {
        value: attrStr,
        index: i,
        tagClosed
      };
    }
    __name(readAttributeStr, "readAttributeStr");
    var validAttrStrRegxp = new RegExp(`(\\s*)([^\\s=]+)(\\s*=)?(\\s*(['"])(([\\s\\S])*?)\\5)?`, "g");
    function validateAttributeString(attrStr, options) {
      const matches = util.getAllMatches(attrStr, validAttrStrRegxp);
      const attrNames = {};
      for (let i = 0; i < matches.length; i++) {
        if (matches[i][1].length === 0) {
          return getErrorObject("InvalidAttr", "Attribute '" + matches[i][2] + "' has no space in starting.", getPositionFromMatch(matches[i]));
        } else if (matches[i][3] !== void 0 && matches[i][4] === void 0) {
          return getErrorObject("InvalidAttr", "Attribute '" + matches[i][2] + "' is without value.", getPositionFromMatch(matches[i]));
        } else if (matches[i][3] === void 0 && !options.allowBooleanAttributes) {
          return getErrorObject("InvalidAttr", "boolean attribute '" + matches[i][2] + "' is not allowed.", getPositionFromMatch(matches[i]));
        }
        const attrName = matches[i][2];
        if (!validateAttrName(attrName)) {
          return getErrorObject("InvalidAttr", "Attribute '" + attrName + "' is an invalid name.", getPositionFromMatch(matches[i]));
        }
        if (!attrNames.hasOwnProperty(attrName)) {
          attrNames[attrName] = 1;
        } else {
          return getErrorObject("InvalidAttr", "Attribute '" + attrName + "' is repeated.", getPositionFromMatch(matches[i]));
        }
      }
      return true;
    }
    __name(validateAttributeString, "validateAttributeString");
    function validateNumberAmpersand(xmlData, i) {
      let re = /\d/;
      if (xmlData[i] === "x") {
        i++;
        re = /[\da-fA-F]/;
      }
      for (; i < xmlData.length; i++) {
        if (xmlData[i] === ";")
          return i;
        if (!xmlData[i].match(re))
          break;
      }
      return -1;
    }
    __name(validateNumberAmpersand, "validateNumberAmpersand");
    function validateAmpersand(xmlData, i) {
      i++;
      if (xmlData[i] === ";")
        return -1;
      if (xmlData[i] === "#") {
        i++;
        return validateNumberAmpersand(xmlData, i);
      }
      let count4 = 0;
      for (; i < xmlData.length; i++, count4++) {
        if (xmlData[i].match(/\w/) && count4 < 20)
          continue;
        if (xmlData[i] === ";")
          break;
        return -1;
      }
      return i;
    }
    __name(validateAmpersand, "validateAmpersand");
    function getErrorObject(code, message, lineNumber) {
      return {
        err: {
          code,
          msg: message,
          line: lineNumber.line || lineNumber,
          col: lineNumber.col
        }
      };
    }
    __name(getErrorObject, "getErrorObject");
    function validateAttrName(attrName) {
      return util.isName(attrName);
    }
    __name(validateAttrName, "validateAttrName");
    function validateTagName(tagname) {
      return util.isName(tagname);
    }
    __name(validateTagName, "validateTagName");
    function getLineNumberForPosition(xmlData, index) {
      const lines = xmlData.substring(0, index).split(/\r?\n/);
      return {
        line: lines.length,
        // column number is last line's length + 1, because column numbering starts at 1:
        col: lines[lines.length - 1].length + 1
      };
    }
    __name(getLineNumberForPosition, "getLineNumberForPosition");
    function getPositionFromMatch(match2) {
      return match2.startIndex + match2[1].length;
    }
    __name(getPositionFromMatch, "getPositionFromMatch");
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/xmlparser/OptionsBuilder.js
var require_OptionsBuilder = __commonJS({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/xmlparser/OptionsBuilder.js"(exports) {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var { DANGEROUS_PROPERTY_NAMES, criticalProperties } = require_util();
    var defaultOnDangerousProperty = /* @__PURE__ */ __name((name) => {
      if (DANGEROUS_PROPERTY_NAMES.includes(name)) {
        return "__" + name;
      }
      return name;
    }, "defaultOnDangerousProperty");
    var defaultOptions = {
      preserveOrder: false,
      attributeNamePrefix: "@_",
      attributesGroupName: false,
      textNodeName: "#text",
      ignoreAttributes: true,
      removeNSPrefix: false,
      // remove NS from tag name or attribute name if true
      allowBooleanAttributes: false,
      //a tag can have attributes without any value
      //ignoreRootElement : false,
      parseTagValue: true,
      parseAttributeValue: false,
      trimValues: true,
      //Trim string values of tag and attributes
      cdataPropName: false,
      numberParseOptions: {
        hex: true,
        leadingZeros: true,
        eNotation: true
      },
      tagValueProcessor: /* @__PURE__ */ __name(function(tagName, val) {
        return val;
      }, "tagValueProcessor"),
      attributeValueProcessor: /* @__PURE__ */ __name(function(attrName, val) {
        return val;
      }, "attributeValueProcessor"),
      stopNodes: [],
      //nested tags will not be parsed even for errors
      alwaysCreateTextNode: false,
      isArray: /* @__PURE__ */ __name(() => false, "isArray"),
      commentPropName: false,
      unpairedTags: [],
      processEntities: true,
      htmlEntities: false,
      ignoreDeclaration: false,
      ignorePiTags: false,
      transformTagName: false,
      transformAttributeName: false,
      updateTag: /* @__PURE__ */ __name(function(tagName, jPath, attrs) {
        return tagName;
      }, "updateTag"),
      // skipEmptyListItem: false
      captureMetaData: false,
      maxNestedTags: 100,
      strictReservedNames: true,
      onDangerousProperty: defaultOnDangerousProperty
    };
    function validatePropertyName(propertyName, optionName) {
      if (typeof propertyName !== "string") {
        return;
      }
      const normalized3 = propertyName.toLowerCase();
      if (DANGEROUS_PROPERTY_NAMES.some((dangerous) => normalized3 === dangerous.toLowerCase())) {
        throw new Error(
          `[SECURITY] Invalid ${optionName}: "${propertyName}" is a reserved JavaScript keyword that could cause prototype pollution`
        );
      }
      if (criticalProperties.some((dangerous) => normalized3 === dangerous.toLowerCase())) {
        throw new Error(
          `[SECURITY] Invalid ${optionName}: "${propertyName}" is a reserved JavaScript keyword that could cause prototype pollution`
        );
      }
    }
    __name(validatePropertyName, "validatePropertyName");
    function normalizeProcessEntities(value) {
      if (typeof value === "boolean") {
        return {
          enabled: value,
          // true or false
          maxEntitySize: 1e4,
          maxExpansionDepth: 10,
          maxTotalExpansions: 1e3,
          maxExpandedLength: 1e5,
          allowedTags: null,
          tagFilter: null
        };
      }
      if (typeof value === "object" && value !== null) {
        return {
          enabled: value.enabled !== false,
          maxEntitySize: Math.max(1, value.maxEntitySize ?? 1e4),
          maxExpansionDepth: Math.max(1, value.maxExpansionDepth ?? 1e4),
          maxTotalExpansions: Math.max(1, value.maxTotalExpansions ?? Infinity),
          maxExpandedLength: Math.max(1, value.maxExpandedLength ?? 1e5),
          maxEntityCount: Math.max(1, value.maxEntityCount ?? 1e3),
          allowedTags: value.allowedTags ?? null,
          tagFilter: value.tagFilter ?? null
        };
      }
      return normalizeProcessEntities(true);
    }
    __name(normalizeProcessEntities, "normalizeProcessEntities");
    var buildOptions = /* @__PURE__ */ __name(function(options) {
      const built = Object.assign({}, defaultOptions, options);
      const propertyNameOptions = [
        { value: built.attributeNamePrefix, name: "attributeNamePrefix" },
        { value: built.attributesGroupName, name: "attributesGroupName" },
        { value: built.textNodeName, name: "textNodeName" },
        { value: built.cdataPropName, name: "cdataPropName" },
        { value: built.commentPropName, name: "commentPropName" }
      ];
      for (const { value, name } of propertyNameOptions) {
        if (value) {
          validatePropertyName(value, name);
        }
      }
      if (built.onDangerousProperty === null) {
        built.onDangerousProperty = defaultOnDangerousProperty;
      }
      built.processEntities = normalizeProcessEntities(built.processEntities);
      return built;
    }, "buildOptions");
    exports.buildOptions = buildOptions;
    exports.defaultOptions = defaultOptions;
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/xmlparser/xmlNode.js
var require_xmlNode = __commonJS({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/xmlparser/xmlNode.js"(exports, module) {
    "use strict";
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var XmlNode = class {
      static {
        __name(this, "XmlNode");
      }
      constructor(tagname) {
        this.tagname = tagname;
        this.child = [];
        this[":@"] = {};
      }
      add(key, val) {
        if (key === "__proto__") key = "#__proto__";
        this.child.push({ [key]: val });
      }
      addChild(node) {
        if (node.tagname === "__proto__") node.tagname = "#__proto__";
        if (node[":@"] && Object.keys(node[":@"]).length > 0) {
          this.child.push({ [node.tagname]: node.child, [":@"]: node[":@"] });
        } else {
          this.child.push({ [node.tagname]: node.child });
        }
      }
    };
    module.exports = XmlNode;
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/xmlparser/DocTypeReader.js
var require_DocTypeReader = __commonJS({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/xmlparser/DocTypeReader.js"(exports, module) {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var util = require_util();
    var DocTypeReader = class {
      static {
        __name(this, "DocTypeReader");
      }
      constructor(options) {
        this.suppressValidationErr = !options;
        this.options = options || {};
      }
      readDocType(xmlData, i) {
        const entities = /* @__PURE__ */ Object.create(null);
        let entityCount = 0;
        if (xmlData[i + 3] === "O" && xmlData[i + 4] === "C" && xmlData[i + 5] === "T" && xmlData[i + 6] === "Y" && xmlData[i + 7] === "P" && xmlData[i + 8] === "E") {
          i = i + 9;
          let angleBracketsCount = 1;
          let hasBody = false, comment = false;
          let exp = "";
          for (; i < xmlData.length; i++) {
            if (xmlData[i] === "<" && !comment) {
              if (hasBody && hasSeq(xmlData, "!ENTITY", i)) {
                i += 7;
                let entityName, val;
                [entityName, val, i] = this.readEntityExp(xmlData, i + 1, this.suppressValidationErr);
                if (val.indexOf("&") === -1) {
                  if (this.options.enabled !== false && this.options.maxEntityCount != null && entityCount >= this.options.maxEntityCount) {
                    throw new Error(
                      `Entity count (${entityCount + 1}) exceeds maximum allowed (${this.options.maxEntityCount})`
                    );
                  }
                  const escaped = entityName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                  entities[entityName] = {
                    regx: RegExp(`&${escaped};`, "g"),
                    val
                  };
                  entityCount++;
                }
              } else if (hasBody && hasSeq(xmlData, "!ELEMENT", i)) {
                i += 8;
                const { index } = this.readElementExp(xmlData, i + 1);
                i = index;
              } else if (hasBody && hasSeq(xmlData, "!ATTLIST", i)) {
                i += 8;
              } else if (hasBody && hasSeq(xmlData, "!NOTATION", i)) {
                i += 9;
                const { index } = this.readNotationExp(xmlData, i + 1, this.suppressValidationErr);
                i = index;
              } else if (hasSeq(xmlData, "!--", i)) {
                comment = true;
              } else {
                throw new Error(`Invalid DOCTYPE`);
              }
              angleBracketsCount++;
              exp = "";
            } else if (xmlData[i] === ">") {
              if (comment) {
                if (xmlData[i - 1] === "-" && xmlData[i - 2] === "-") {
                  comment = false;
                  angleBracketsCount--;
                }
              } else {
                angleBracketsCount--;
              }
              if (angleBracketsCount === 0) {
                break;
              }
            } else if (xmlData[i] === "[") {
              hasBody = true;
            } else {
              exp += xmlData[i];
            }
          }
          if (angleBracketsCount !== 0) {
            throw new Error(`Unclosed DOCTYPE`);
          }
        } else {
          throw new Error(`Invalid Tag instead of DOCTYPE`);
        }
        return { entities, i };
      }
      readEntityExp(xmlData, i) {
        i = skipWhitespace(xmlData, i);
        let entityName = "";
        while (i < xmlData.length && !/\s/.test(xmlData[i]) && xmlData[i] !== '"' && xmlData[i] !== "'") {
          entityName += xmlData[i];
          i++;
        }
        validateEntityName(entityName);
        i = skipWhitespace(xmlData, i);
        if (!this.suppressValidationErr) {
          if (xmlData.substring(i, i + 6).toUpperCase() === "SYSTEM") {
            throw new Error("External entities are not supported");
          } else if (xmlData[i] === "%") {
            throw new Error("Parameter entities are not supported");
          }
        }
        let entityValue = "";
        [i, entityValue] = this.readIdentifierVal(xmlData, i, "entity");
        if (this.options.enabled !== false && this.options.maxEntitySize != null && entityValue.length > this.options.maxEntitySize) {
          throw new Error(
            `Entity "${entityName}" size (${entityValue.length}) exceeds maximum allowed size (${this.options.maxEntitySize})`
          );
        }
        i--;
        return [entityName, entityValue, i];
      }
      readNotationExp(xmlData, i) {
        i = skipWhitespace(xmlData, i);
        let notationName = "";
        while (i < xmlData.length && !/\s/.test(xmlData[i])) {
          notationName += xmlData[i];
          i++;
        }
        !this.suppressValidationErr && validateEntityName(notationName);
        i = skipWhitespace(xmlData, i);
        const identifierType = xmlData.substring(i, i + 6).toUpperCase();
        if (!this.suppressValidationErr && identifierType !== "SYSTEM" && identifierType !== "PUBLIC") {
          throw new Error(`Expected SYSTEM or PUBLIC, found "${identifierType}"`);
        }
        i += identifierType.length;
        i = skipWhitespace(xmlData, i);
        let publicIdentifier = null;
        let systemIdentifier = null;
        if (identifierType === "PUBLIC") {
          [i, publicIdentifier] = this.readIdentifierVal(xmlData, i, "publicIdentifier");
          i = skipWhitespace(xmlData, i);
          if (xmlData[i] === '"' || xmlData[i] === "'") {
            [i, systemIdentifier] = this.readIdentifierVal(xmlData, i, "systemIdentifier");
          }
        } else if (identifierType === "SYSTEM") {
          [i, systemIdentifier] = this.readIdentifierVal(xmlData, i, "systemIdentifier");
          if (!this.suppressValidationErr && !systemIdentifier) {
            throw new Error("Missing mandatory system identifier for SYSTEM notation");
          }
        }
        return { notationName, publicIdentifier, systemIdentifier, index: --i };
      }
      readIdentifierVal(xmlData, i, type) {
        let identifierVal = "";
        const startChar = xmlData[i];
        if (startChar !== '"' && startChar !== "'") {
          throw new Error(`Expected quoted string, found "${startChar}"`);
        }
        i++;
        while (i < xmlData.length && xmlData[i] !== startChar) {
          identifierVal += xmlData[i];
          i++;
        }
        if (xmlData[i] !== startChar) {
          throw new Error(`Unterminated ${type} value`);
        }
        i++;
        return [i, identifierVal];
      }
      readElementExp(xmlData, i) {
        i = skipWhitespace(xmlData, i);
        let elementName = "";
        while (i < xmlData.length && !/\s/.test(xmlData[i])) {
          elementName += xmlData[i];
          i++;
        }
        if (!this.suppressValidationErr && !util.isName(elementName)) {
          throw new Error(`Invalid element name: "${elementName}"`);
        }
        i = skipWhitespace(xmlData, i);
        let contentModel = "";
        if (xmlData[i] === "E" && hasSeq(xmlData, "MPTY", i)) {
          i += 4;
        } else if (xmlData[i] === "A" && hasSeq(xmlData, "NY", i)) {
          i += 2;
        } else if (xmlData[i] === "(") {
          i++;
          while (i < xmlData.length && xmlData[i] !== ")") {
            contentModel += xmlData[i];
            i++;
          }
          if (xmlData[i] !== ")") {
            throw new Error("Unterminated content model");
          }
        } else if (!this.suppressValidationErr) {
          throw new Error(`Invalid Element Expression, found "${xmlData[i]}"`);
        }
        return {
          elementName,
          contentModel: contentModel.trim(),
          index: i
        };
      }
      readAttlistExp(xmlData, i) {
        i = skipWhitespace(xmlData, i);
        let elementName = "";
        while (i < xmlData.length && !/\s/.test(xmlData[i])) {
          elementName += xmlData[i];
          i++;
        }
        validateEntityName(elementName);
        i = skipWhitespace(xmlData, i);
        let attributeName = "";
        while (i < xmlData.length && !/\s/.test(xmlData[i])) {
          attributeName += xmlData[i];
          i++;
        }
        if (!validateEntityName(attributeName)) {
          throw new Error(`Invalid attribute name: "${attributeName}"`);
        }
        i = skipWhitespace(xmlData, i);
        let attributeType = "";
        if (xmlData.substring(i, i + 8).toUpperCase() === "NOTATION") {
          attributeType = "NOTATION";
          i += 8;
          i = skipWhitespace(xmlData, i);
          if (xmlData[i] !== "(") {
            throw new Error(`Expected '(', found "${xmlData[i]}"`);
          }
          i++;
          let allowedNotations = [];
          while (i < xmlData.length && xmlData[i] !== ")") {
            let notation = "";
            while (i < xmlData.length && xmlData[i] !== "|" && xmlData[i] !== ")") {
              notation += xmlData[i];
              i++;
            }
            notation = notation.trim();
            if (!validateEntityName(notation)) {
              throw new Error(`Invalid notation name: "${notation}"`);
            }
            allowedNotations.push(notation);
            if (xmlData[i] === "|") {
              i++;
              i = skipWhitespace(xmlData, i);
            }
          }
          if (xmlData[i] !== ")") {
            throw new Error("Unterminated list of notations");
          }
          i++;
          attributeType += " (" + allowedNotations.join("|") + ")";
        } else {
          while (i < xmlData.length && !/\s/.test(xmlData[i])) {
            attributeType += xmlData[i];
            i++;
          }
          const validTypes = ["CDATA", "ID", "IDREF", "IDREFS", "ENTITY", "ENTITIES", "NMTOKEN", "NMTOKENS"];
          if (!this.suppressValidationErr && !validTypes.includes(attributeType.toUpperCase())) {
            throw new Error(`Invalid attribute type: "${attributeType}"`);
          }
        }
        i = skipWhitespace(xmlData, i);
        let defaultValue = "";
        if (xmlData.substring(i, i + 8).toUpperCase() === "#REQUIRED") {
          defaultValue = "#REQUIRED";
          i += 8;
        } else if (xmlData.substring(i, i + 7).toUpperCase() === "#IMPLIED") {
          defaultValue = "#IMPLIED";
          i += 7;
        } else {
          [i, defaultValue] = this.readIdentifierVal(xmlData, i, "ATTLIST");
        }
        return {
          elementName,
          attributeName,
          attributeType,
          defaultValue,
          index: i
        };
      }
    };
    var skipWhitespace = /* @__PURE__ */ __name((data, index) => {
      while (index < data.length && /\s/.test(data[index])) {
        index++;
      }
      return index;
    }, "skipWhitespace");
    function hasSeq(data, seq, i) {
      for (let j = 0; j < seq.length; j++) {
        if (seq[j] !== data[i + j + 1]) return false;
      }
      return true;
    }
    __name(hasSeq, "hasSeq");
    function validateEntityName(name) {
      if (util.isName(name))
        return name;
      else
        throw new Error(`Invalid entity name ${name}`);
    }
    __name(validateEntityName, "validateEntityName");
    module.exports = DocTypeReader;
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/strnum/strnum.js
var require_strnum = __commonJS({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/strnum/strnum.js"(exports, module) {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var hexRegex = /^[-+]?0x[a-fA-F0-9]+$/;
    var numRegex = /^([\-\+])?(0*)([0-9]*(\.[0-9]*)?)$/;
    var consider = {
      hex: true,
      // oct: false,
      leadingZeros: true,
      decimalPoint: ".",
      eNotation: true
      //skipLike: /regex/
    };
    function toNumber(str, options = {}) {
      options = Object.assign({}, consider, options);
      if (!str || typeof str !== "string") return str;
      let trimmedStr = str.trim();
      if (options.skipLike !== void 0 && options.skipLike.test(trimmedStr)) return str;
      else if (str === "0") return 0;
      else if (options.hex && hexRegex.test(trimmedStr)) {
        return parse_int(trimmedStr, 16);
      } else if (trimmedStr.search(/[eE]/) !== -1) {
        const notation = trimmedStr.match(/^([-\+])?(0*)([0-9]*(\.[0-9]*)?[eE][-\+]?[0-9]+)$/);
        if (notation) {
          if (options.leadingZeros) {
            trimmedStr = (notation[1] || "") + notation[3];
          } else {
            if (notation[2] === "0" && notation[3][0] === ".") {
            } else {
              return str;
            }
          }
          return options.eNotation ? Number(trimmedStr) : str;
        } else {
          return str;
        }
      } else {
        const match2 = numRegex.exec(trimmedStr);
        if (match2) {
          const sign = match2[1];
          const leadingZeros = match2[2];
          let numTrimmedByZeros = trimZeros(match2[3]);
          if (!options.leadingZeros && leadingZeros.length > 0 && sign && trimmedStr[2] !== ".") return str;
          else if (!options.leadingZeros && leadingZeros.length > 0 && !sign && trimmedStr[1] !== ".") return str;
          else if (options.leadingZeros && leadingZeros === str) return 0;
          else {
            const num = Number(trimmedStr);
            const numStr = "" + num;
            if (numStr.search(/[eE]/) !== -1) {
              if (options.eNotation) return num;
              else return str;
            } else if (trimmedStr.indexOf(".") !== -1) {
              if (numStr === "0" && numTrimmedByZeros === "") return num;
              else if (numStr === numTrimmedByZeros) return num;
              else if (sign && numStr === "-" + numTrimmedByZeros) return num;
              else return str;
            }
            if (leadingZeros) {
              return numTrimmedByZeros === numStr || sign + numTrimmedByZeros === numStr ? num : str;
            } else {
              return trimmedStr === numStr || trimmedStr === sign + numStr ? num : str;
            }
          }
        } else {
          return str;
        }
      }
    }
    __name(toNumber, "toNumber");
    function trimZeros(numStr) {
      if (numStr && numStr.indexOf(".") !== -1) {
        numStr = numStr.replace(/0+$/, "");
        if (numStr === ".") numStr = "0";
        else if (numStr[0] === ".") numStr = "0" + numStr;
        else if (numStr[numStr.length - 1] === ".") numStr = numStr.substr(0, numStr.length - 1);
        return numStr;
      }
      return numStr;
    }
    __name(trimZeros, "trimZeros");
    function parse_int(numStr, base) {
      if (parseInt) return parseInt(numStr, base);
      else if (Number.parseInt) return Number.parseInt(numStr, base);
      else if (window && window.parseInt) return window.parseInt(numStr, base);
      else throw new Error("parseInt, Number.parseInt, window.parseInt are not supported");
    }
    __name(parse_int, "parse_int");
    module.exports = toNumber;
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/ignoreAttributes.js
var require_ignoreAttributes = __commonJS({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/ignoreAttributes.js"(exports, module) {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    function getIgnoreAttributesFn(ignoreAttributes) {
      if (typeof ignoreAttributes === "function") {
        return ignoreAttributes;
      }
      if (Array.isArray(ignoreAttributes)) {
        return (attrName) => {
          for (const pattern of ignoreAttributes) {
            if (typeof pattern === "string" && attrName === pattern) {
              return true;
            }
            if (pattern instanceof RegExp && pattern.test(attrName)) {
              return true;
            }
          }
        };
      }
      return () => false;
    }
    __name(getIgnoreAttributesFn, "getIgnoreAttributesFn");
    module.exports = getIgnoreAttributesFn;
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/xmlparser/OrderedObjParser.js
var require_OrderedObjParser = __commonJS({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/xmlparser/OrderedObjParser.js"(exports, module) {
    "use strict";
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var util = require_util();
    var xmlNode = require_xmlNode();
    var DocTypeReader = require_DocTypeReader();
    var toNumber = require_strnum();
    var getIgnoreAttributesFn = require_ignoreAttributes();
    var OrderedObjParser = class {
      static {
        __name(this, "OrderedObjParser");
      }
      constructor(options) {
        this.options = options;
        this.currentNode = null;
        this.tagsNodeStack = [];
        this.docTypeEntities = {};
        this.lastEntities = {
          "apos": { regex: /&(apos|#39|#x27);/g, val: "'" },
          "gt": { regex: /&(gt|#62|#x3E);/g, val: ">" },
          "lt": { regex: /&(lt|#60|#x3C);/g, val: "<" },
          "quot": { regex: /&(quot|#34|#x22);/g, val: '"' }
        };
        this.ampEntity = { regex: /&(amp|#38|#x26);/g, val: "&" };
        this.htmlEntities = {
          "space": { regex: /&(nbsp|#160);/g, val: " " },
          // "lt" : { regex: /&(lt|#60);/g, val: "<" },
          // "gt" : { regex: /&(gt|#62);/g, val: ">" },
          // "amp" : { regex: /&(amp|#38);/g, val: "&" },
          // "quot" : { regex: /&(quot|#34);/g, val: "\"" },
          // "apos" : { regex: /&(apos|#39);/g, val: "'" },
          "cent": { regex: /&(cent|#162);/g, val: "\xA2" },
          "pound": { regex: /&(pound|#163);/g, val: "\xA3" },
          "yen": { regex: /&(yen|#165);/g, val: "\xA5" },
          "euro": { regex: /&(euro|#8364);/g, val: "\u20AC" },
          "copyright": { regex: /&(copy|#169);/g, val: "\xA9" },
          "reg": { regex: /&(reg|#174);/g, val: "\xAE" },
          "inr": { regex: /&(inr|#8377);/g, val: "\u20B9" },
          "num_dec": { regex: /&#([0-9]{1,7});/g, val: /* @__PURE__ */ __name((_, str) => fromCodePoint(str, 10, "&#"), "val") },
          "num_hex": { regex: /&#x([0-9a-fA-F]{1,6});/g, val: /* @__PURE__ */ __name((_, str) => fromCodePoint(str, 16, "&#x"), "val") }
        };
        this.addExternalEntities = addExternalEntities;
        this.parseXml = parseXml;
        this.parseTextData = parseTextData;
        this.resolveNameSpace = resolveNameSpace;
        this.buildAttributesMap = buildAttributesMap;
        this.isItStopNode = isItStopNode;
        this.replaceEntitiesValue = replaceEntitiesValue;
        this.readStopNodeData = readStopNodeData;
        this.saveTextToParentTag = saveTextToParentTag;
        this.addChild = addChild;
        this.ignoreAttributesFn = getIgnoreAttributesFn(this.options.ignoreAttributes);
        this.entityExpansionCount = 0;
        this.currentExpandedLength = 0;
        if (this.options.stopNodes && this.options.stopNodes.length > 0) {
          this.stopNodesExact = /* @__PURE__ */ new Set();
          this.stopNodesWildcard = /* @__PURE__ */ new Set();
          for (let i = 0; i < this.options.stopNodes.length; i++) {
            const stopNodeExp = this.options.stopNodes[i];
            if (typeof stopNodeExp !== "string") continue;
            if (stopNodeExp.startsWith("*.")) {
              this.stopNodesWildcard.add(stopNodeExp.substring(2));
            } else {
              this.stopNodesExact.add(stopNodeExp);
            }
          }
        }
      }
    };
    function addExternalEntities(externalEntities) {
      const entKeys = Object.keys(externalEntities);
      for (let i = 0; i < entKeys.length; i++) {
        const ent = entKeys[i];
        const escaped = ent.replace(/[.\-+*:]/g, "\\.");
        this.lastEntities[ent] = {
          regex: new RegExp("&" + escaped + ";", "g"),
          val: externalEntities[ent]
        };
      }
    }
    __name(addExternalEntities, "addExternalEntities");
    function parseTextData(val, tagName, jPath, dontTrim, hasAttributes, isLeafNode, escapeEntities) {
      if (val !== void 0) {
        if (this.options.trimValues && !dontTrim) {
          val = val.trim();
        }
        if (val.length > 0) {
          if (!escapeEntities) val = this.replaceEntitiesValue(val, tagName, jPath);
          const newval = this.options.tagValueProcessor(tagName, val, jPath, hasAttributes, isLeafNode);
          if (newval === null || newval === void 0) {
            return val;
          } else if (typeof newval !== typeof val || newval !== val) {
            return newval;
          } else if (this.options.trimValues) {
            return parseValue(val, this.options.parseTagValue, this.options.numberParseOptions);
          } else {
            const trimmedVal = val.trim();
            if (trimmedVal === val) {
              return parseValue(val, this.options.parseTagValue, this.options.numberParseOptions);
            } else {
              return val;
            }
          }
        }
      }
    }
    __name(parseTextData, "parseTextData");
    function resolveNameSpace(tagname) {
      if (this.options.removeNSPrefix) {
        const tags = tagname.split(":");
        const prefix = tagname.charAt(0) === "/" ? "/" : "";
        if (tags[0] === "xmlns") {
          return "";
        }
        if (tags.length === 2) {
          tagname = prefix + tags[1];
        }
      }
      return tagname;
    }
    __name(resolveNameSpace, "resolveNameSpace");
    var attrsRegx = new RegExp(`([^\\s=]+)\\s*(=\\s*(['"])([\\s\\S]*?)\\3)?`, "gm");
    function buildAttributesMap(attrStr, jPath, tagName) {
      if (this.options.ignoreAttributes !== true && typeof attrStr === "string") {
        const matches = util.getAllMatches(attrStr, attrsRegx);
        const len = matches.length;
        const attrs = {};
        for (let i = 0; i < len; i++) {
          const attrName = this.resolveNameSpace(matches[i][1]);
          if (this.ignoreAttributesFn(attrName, jPath)) {
            continue;
          }
          let oldVal = matches[i][4];
          let aName = this.options.attributeNamePrefix + attrName;
          if (attrName.length) {
            if (this.options.transformAttributeName) {
              aName = this.options.transformAttributeName(aName);
            }
            aName = sanitizeName(aName, this.options);
            if (oldVal !== void 0) {
              if (this.options.trimValues) {
                oldVal = oldVal.trim();
              }
              oldVal = this.replaceEntitiesValue(oldVal, tagName, jPath);
              const newVal = this.options.attributeValueProcessor(attrName, oldVal, jPath);
              if (newVal === null || newVal === void 0) {
                attrs[aName] = oldVal;
              } else if (typeof newVal !== typeof oldVal || newVal !== oldVal) {
                attrs[aName] = newVal;
              } else {
                attrs[aName] = parseValue(
                  oldVal,
                  this.options.parseAttributeValue,
                  this.options.numberParseOptions
                );
              }
            } else if (this.options.allowBooleanAttributes) {
              attrs[aName] = true;
            }
          }
        }
        if (!Object.keys(attrs).length) {
          return;
        }
        if (this.options.attributesGroupName) {
          const attrCollection = {};
          attrCollection[this.options.attributesGroupName] = attrs;
          return attrCollection;
        }
        return attrs;
      }
    }
    __name(buildAttributesMap, "buildAttributesMap");
    var parseXml = /* @__PURE__ */ __name(function(xmlData) {
      xmlData = xmlData.replace(/\r\n?/g, "\n");
      const xmlObj = new xmlNode("!xml");
      let currentNode = xmlObj;
      let textData = "";
      let jPath = "";
      this.entityExpansionCount = 0;
      this.currentExpandedLength = 0;
      const docTypeReader = new DocTypeReader(this.options.processEntities);
      for (let i = 0; i < xmlData.length; i++) {
        const ch = xmlData[i];
        if (ch === "<") {
          if (xmlData[i + 1] === "/") {
            const closeIndex = findClosingIndex(xmlData, ">", i, "Closing Tag is not closed.");
            let tagName = xmlData.substring(i + 2, closeIndex).trim();
            if (this.options.removeNSPrefix) {
              const colonIndex = tagName.indexOf(":");
              if (colonIndex !== -1) {
                tagName = tagName.substr(colonIndex + 1);
              }
            }
            if (this.options.transformTagName) {
              tagName = this.options.transformTagName(tagName);
            }
            if (currentNode) {
              textData = this.saveTextToParentTag(textData, currentNode, jPath);
            }
            const lastTagName = jPath.substring(jPath.lastIndexOf(".") + 1);
            if (tagName && this.options.unpairedTags.indexOf(tagName) !== -1) {
              throw new Error(`Unpaired tag can not be used as closing tag: </${tagName}>`);
            }
            let propIndex = 0;
            if (lastTagName && this.options.unpairedTags.indexOf(lastTagName) !== -1) {
              propIndex = jPath.lastIndexOf(".", jPath.lastIndexOf(".") - 1);
              this.tagsNodeStack.pop();
            } else {
              propIndex = jPath.lastIndexOf(".");
            }
            jPath = jPath.substring(0, propIndex);
            currentNode = this.tagsNodeStack.pop();
            textData = "";
            i = closeIndex;
          } else if (xmlData[i + 1] === "?") {
            let tagData = readTagExp(xmlData, i, false, "?>");
            if (!tagData) throw new Error("Pi Tag is not closed.");
            textData = this.saveTextToParentTag(textData, currentNode, jPath);
            if (this.options.ignoreDeclaration && tagData.tagName === "?xml" || this.options.ignorePiTags) {
            } else {
              const childNode = new xmlNode(tagData.tagName);
              childNode.add(this.options.textNodeName, "");
              if (tagData.tagName !== tagData.tagExp && tagData.attrExpPresent) {
                childNode[":@"] = this.buildAttributesMap(tagData.tagExp, jPath, tagData.tagName);
              }
              this.addChild(currentNode, childNode, jPath, i);
            }
            i = tagData.closeIndex + 1;
          } else if (xmlData.substr(i + 1, 3) === "!--") {
            const endIndex = findClosingIndex(xmlData, "-->", i + 4, "Comment is not closed.");
            if (this.options.commentPropName) {
              const comment = xmlData.substring(i + 4, endIndex - 2);
              textData = this.saveTextToParentTag(textData, currentNode, jPath);
              currentNode.add(this.options.commentPropName, [{ [this.options.textNodeName]: comment }]);
            }
            i = endIndex;
          } else if (xmlData.substr(i + 1, 2) === "!D") {
            const result = docTypeReader.readDocType(xmlData, i);
            this.docTypeEntities = result.entities;
            i = result.i;
          } else if (xmlData.substr(i + 1, 2) === "![") {
            const closeIndex = findClosingIndex(xmlData, "]]>", i, "CDATA is not closed.") - 2;
            const tagExp = xmlData.substring(i + 9, closeIndex);
            textData = this.saveTextToParentTag(textData, currentNode, jPath);
            let val = this.parseTextData(tagExp, currentNode.tagname, jPath, true, false, true, true);
            if (val == void 0) val = "";
            if (this.options.cdataPropName) {
              currentNode.add(this.options.cdataPropName, [{ [this.options.textNodeName]: tagExp }]);
            } else {
              currentNode.add(this.options.textNodeName, val);
            }
            i = closeIndex + 2;
          } else {
            let result = readTagExp(xmlData, i, this.options.removeNSPrefix);
            let tagName = result.tagName;
            const rawTagName = result.rawTagName;
            let tagExp = result.tagExp;
            let attrExpPresent = result.attrExpPresent;
            let closeIndex = result.closeIndex;
            if (this.options.transformTagName) {
              const newTagName = this.options.transformTagName(tagName);
              if (tagExp === tagName) {
                tagExp = newTagName;
              }
              tagName = newTagName;
            }
            if (this.options.strictReservedNames && (tagName === this.options.commentPropName || tagName === this.options.cdataPropName || tagName === this.options.textNodeName || tagName === this.options.attributesGroupName)) {
              throw new Error(`Invalid tag name: ${tagName}`);
            }
            if (currentNode && textData) {
              if (currentNode.tagname !== "!xml") {
                textData = this.saveTextToParentTag(textData, currentNode, jPath, false);
              }
            }
            const lastTag = currentNode;
            if (lastTag && this.options.unpairedTags.indexOf(lastTag.tagname) !== -1) {
              currentNode = this.tagsNodeStack.pop();
              jPath = jPath.substring(0, jPath.lastIndexOf("."));
            }
            if (tagName !== xmlObj.tagname) {
              jPath += jPath ? "." + tagName : tagName;
            }
            const startIndex = i;
            if (this.isItStopNode(this.stopNodesExact, this.stopNodesWildcard, jPath, tagName)) {
              let tagContent = "";
              if (tagExp.length > 0 && tagExp.lastIndexOf("/") === tagExp.length - 1) {
                if (tagName[tagName.length - 1] === "/") {
                  tagName = tagName.substr(0, tagName.length - 1);
                  jPath = jPath.substr(0, jPath.length - 1);
                  tagExp = tagName;
                } else {
                  tagExp = tagExp.substr(0, tagExp.length - 1);
                }
                i = result.closeIndex;
              } else if (this.options.unpairedTags.indexOf(tagName) !== -1) {
                i = result.closeIndex;
              } else {
                const result2 = this.readStopNodeData(xmlData, rawTagName, closeIndex + 1);
                if (!result2) throw new Error(`Unexpected end of ${rawTagName}`);
                i = result2.i;
                tagContent = result2.tagContent;
              }
              const childNode = new xmlNode(tagName);
              if (tagName !== tagExp && attrExpPresent) {
                childNode[":@"] = this.buildAttributesMap(tagExp, jPath, tagName);
              }
              if (tagContent) {
                tagContent = this.parseTextData(tagContent, tagName, jPath, true, attrExpPresent, true, true);
              }
              jPath = jPath.substr(0, jPath.lastIndexOf("."));
              childNode.add(this.options.textNodeName, tagContent);
              this.addChild(currentNode, childNode, jPath, startIndex);
            } else {
              if (tagExp.length > 0 && tagExp.lastIndexOf("/") === tagExp.length - 1) {
                if (tagName[tagName.length - 1] === "/") {
                  tagName = tagName.substr(0, tagName.length - 1);
                  jPath = jPath.substr(0, jPath.length - 1);
                  tagExp = tagName;
                } else {
                  tagExp = tagExp.substr(0, tagExp.length - 1);
                }
                if (this.options.transformTagName) {
                  const newTagName = this.options.transformTagName(tagName);
                  if (tagExp === tagName) {
                    tagExp = newTagName;
                  }
                  tagName = newTagName;
                }
                const childNode = new xmlNode(tagName);
                if (tagName !== tagExp && attrExpPresent) {
                  childNode[":@"] = this.buildAttributesMap(tagExp, jPath, tagName);
                }
                this.addChild(currentNode, childNode, jPath, startIndex);
                jPath = jPath.substr(0, jPath.lastIndexOf("."));
              } else if (this.options.unpairedTags.indexOf(tagName) !== -1) {
                const childNode = new xmlNode(tagName);
                if (tagName !== tagExp && attrExpPresent) {
                  childNode[":@"] = this.buildAttributesMap(tagExp, jPath);
                }
                this.addChild(currentNode, childNode, jPath, startIndex);
                jPath = jPath.substr(0, jPath.lastIndexOf("."));
                i = result.closeIndex;
                continue;
              } else {
                const childNode = new xmlNode(tagName);
                if (this.tagsNodeStack.length > this.options.maxNestedTags) {
                  throw new Error("Maximum nested tags exceeded");
                }
                this.tagsNodeStack.push(currentNode);
                if (tagName !== tagExp && attrExpPresent) {
                  childNode[":@"] = this.buildAttributesMap(tagExp, jPath, tagName);
                }
                this.addChild(currentNode, childNode, jPath);
                currentNode = childNode;
              }
              textData = "";
              i = closeIndex;
            }
          }
        } else {
          textData += xmlData[i];
        }
      }
      return xmlObj.child;
    }, "parseXml");
    function addChild(currentNode, childNode, jPath, startIndex) {
      if (!this.options.captureMetaData) startIndex = void 0;
      const result = this.options.updateTag(childNode.tagname, jPath, childNode[":@"]);
      if (result === false) {
      } else if (typeof result === "string") {
        childNode.tagname = result;
        currentNode.addChild(childNode, startIndex);
      } else {
        currentNode.addChild(childNode, startIndex);
      }
    }
    __name(addChild, "addChild");
    var replaceEntitiesValue = /* @__PURE__ */ __name(function(val, tagName, jPath) {
      if (val.indexOf("&") === -1) {
        return val;
      }
      const entityConfig = this.options.processEntities;
      if (!entityConfig.enabled) {
        return val;
      }
      if (entityConfig.allowedTags) {
        if (!entityConfig.allowedTags.includes(tagName)) {
          return val;
        }
      }
      if (entityConfig.tagFilter) {
        if (!entityConfig.tagFilter(tagName, jPath)) {
          return val;
        }
      }
      for (let entityName in this.docTypeEntities) {
        const entity = this.docTypeEntities[entityName];
        const matches = val.match(entity.regx);
        if (matches) {
          this.entityExpansionCount += matches.length;
          if (entityConfig.maxTotalExpansions && this.entityExpansionCount > entityConfig.maxTotalExpansions) {
            throw new Error(
              `Entity expansion limit exceeded: ${this.entityExpansionCount} > ${entityConfig.maxTotalExpansions}`
            );
          }
          const lengthBefore = val.length;
          val = val.replace(entity.regx, entity.val);
          if (entityConfig.maxExpandedLength) {
            this.currentExpandedLength += val.length - lengthBefore;
            if (this.currentExpandedLength > entityConfig.maxExpandedLength) {
              throw new Error(
                `Total expanded content size exceeded: ${this.currentExpandedLength} > ${entityConfig.maxExpandedLength}`
              );
            }
          }
        }
      }
      if (val.indexOf("&") === -1) return val;
      for (const entityName of Object.keys(this.lastEntities)) {
        const entity = this.lastEntities[entityName];
        const matches = val.match(entity.regex);
        if (matches) {
          this.entityExpansionCount += matches.length;
          if (entityConfig.maxTotalExpansions && this.entityExpansionCount > entityConfig.maxTotalExpansions) {
            throw new Error(
              `Entity expansion limit exceeded: ${this.entityExpansionCount} > ${entityConfig.maxTotalExpansions}`
            );
          }
        }
        val = val.replace(entity.regex, entity.val);
      }
      if (val.indexOf("&") === -1) return val;
      if (this.options.htmlEntities) {
        for (const entityName of Object.keys(this.htmlEntities)) {
          const entity = this.htmlEntities[entityName];
          const matches = val.match(entity.regex);
          if (matches) {
            this.entityExpansionCount += matches.length;
            if (entityConfig.maxTotalExpansions && this.entityExpansionCount > entityConfig.maxTotalExpansions) {
              throw new Error(
                `Entity expansion limit exceeded: ${this.entityExpansionCount} > ${entityConfig.maxTotalExpansions}`
              );
            }
          }
          val = val.replace(entity.regex, entity.val);
        }
      }
      val = val.replace(this.ampEntity.regex, this.ampEntity.val);
      return val;
    }, "replaceEntitiesValue");
    function saveTextToParentTag(textData, parentNode, jPath, isLeafNode) {
      if (textData) {
        if (isLeafNode === void 0) isLeafNode = parentNode.child.length === 0;
        textData = this.parseTextData(
          textData,
          parentNode.tagname,
          jPath,
          false,
          parentNode[":@"] ? Object.keys(parentNode[":@"]).length !== 0 : false,
          isLeafNode
        );
        if (textData !== void 0 && textData !== "")
          parentNode.add(this.options.textNodeName, textData);
        textData = "";
      }
      return textData;
    }
    __name(saveTextToParentTag, "saveTextToParentTag");
    function isItStopNode(stopNodesExact, stopNodesWildcard, jPath, currentTagName) {
      if (stopNodesWildcard && stopNodesWildcard.has(currentTagName)) return true;
      if (stopNodesExact && stopNodesExact.has(jPath)) return true;
      return false;
    }
    __name(isItStopNode, "isItStopNode");
    function tagExpWithClosingIndex(xmlData, i, closingChar = ">") {
      let attrBoundary;
      let tagExp = "";
      for (let index = i; index < xmlData.length; index++) {
        let ch = xmlData[index];
        if (attrBoundary) {
          if (ch === attrBoundary) attrBoundary = "";
        } else if (ch === '"' || ch === "'") {
          attrBoundary = ch;
        } else if (ch === closingChar[0]) {
          if (closingChar[1]) {
            if (xmlData[index + 1] === closingChar[1]) {
              return {
                data: tagExp,
                index
              };
            }
          } else {
            return {
              data: tagExp,
              index
            };
          }
        } else if (ch === "	") {
          ch = " ";
        }
        tagExp += ch;
      }
    }
    __name(tagExpWithClosingIndex, "tagExpWithClosingIndex");
    function findClosingIndex(xmlData, str, i, errMsg) {
      const closingIndex = xmlData.indexOf(str, i);
      if (closingIndex === -1) {
        throw new Error(errMsg);
      } else {
        return closingIndex + str.length - 1;
      }
    }
    __name(findClosingIndex, "findClosingIndex");
    function readTagExp(xmlData, i, removeNSPrefix, closingChar = ">") {
      const result = tagExpWithClosingIndex(xmlData, i + 1, closingChar);
      if (!result) return;
      let tagExp = result.data;
      const closeIndex = result.index;
      const separatorIndex = tagExp.search(/\s/);
      let tagName = tagExp;
      let attrExpPresent = true;
      if (separatorIndex !== -1) {
        tagName = tagExp.substring(0, separatorIndex);
        tagExp = tagExp.substring(separatorIndex + 1).trimStart();
      }
      const rawTagName = tagName;
      if (removeNSPrefix) {
        const colonIndex = tagName.indexOf(":");
        if (colonIndex !== -1) {
          tagName = tagName.substr(colonIndex + 1);
          attrExpPresent = tagName !== result.data.substr(colonIndex + 1);
        }
      }
      return {
        tagName,
        tagExp,
        closeIndex,
        attrExpPresent,
        rawTagName
      };
    }
    __name(readTagExp, "readTagExp");
    function readStopNodeData(xmlData, tagName, i) {
      const startIndex = i;
      let openTagCount = 1;
      for (; i < xmlData.length; i++) {
        if (xmlData[i] === "<") {
          if (xmlData[i + 1] === "/") {
            const closeIndex = findClosingIndex(xmlData, ">", i, `${tagName} is not closed`);
            let closeTagName = xmlData.substring(i + 2, closeIndex).trim();
            if (closeTagName === tagName) {
              openTagCount--;
              if (openTagCount === 0) {
                return {
                  tagContent: xmlData.substring(startIndex, i),
                  i: closeIndex
                };
              }
            }
            i = closeIndex;
          } else if (xmlData[i + 1] === "?") {
            const closeIndex = findClosingIndex(xmlData, "?>", i + 1, "StopNode is not closed.");
            i = closeIndex;
          } else if (xmlData.substr(i + 1, 3) === "!--") {
            const closeIndex = findClosingIndex(xmlData, "-->", i + 3, "StopNode is not closed.");
            i = closeIndex;
          } else if (xmlData.substr(i + 1, 2) === "![") {
            const closeIndex = findClosingIndex(xmlData, "]]>", i, "StopNode is not closed.") - 2;
            i = closeIndex;
          } else {
            const tagData = readTagExp(xmlData, i, ">");
            if (tagData) {
              const openTagName = tagData && tagData.tagName;
              if (openTagName === tagName && tagData.tagExp[tagData.tagExp.length - 1] !== "/") {
                openTagCount++;
              }
              i = tagData.closeIndex;
            }
          }
        }
      }
    }
    __name(readStopNodeData, "readStopNodeData");
    function parseValue(val, shouldParse, options) {
      if (shouldParse && typeof val === "string") {
        const newval = val.trim();
        if (newval === "true") return true;
        else if (newval === "false") return false;
        else return toNumber(val, options);
      } else {
        if (util.isExist(val)) {
          return val;
        } else {
          return "";
        }
      }
    }
    __name(parseValue, "parseValue");
    function fromCodePoint(str, base, prefix) {
      const codePoint = Number.parseInt(str, base);
      if (codePoint >= 0 && codePoint <= 1114111) {
        return String.fromCodePoint(codePoint);
      } else {
        return prefix + str + ";";
      }
    }
    __name(fromCodePoint, "fromCodePoint");
    function sanitizeName(name, options) {
      if (util.criticalProperties.includes(name)) {
        throw new Error(`[SECURITY] Invalid name: "${name}" is a reserved JavaScript keyword that could cause prototype pollution`);
      } else if (util.DANGEROUS_PROPERTY_NAMES.includes(name)) {
        return options.onDangerousProperty(name);
      }
      return name;
    }
    __name(sanitizeName, "sanitizeName");
    module.exports = OrderedObjParser;
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/xmlparser/node2json.js
var require_node2json = __commonJS({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/xmlparser/node2json.js"(exports) {
    "use strict";
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    function prettify(node, options) {
      return compress(node, options);
    }
    __name(prettify, "prettify");
    function compress(arr, options, jPath) {
      let text2;
      const compressedObj = {};
      for (let i = 0; i < arr.length; i++) {
        const tagObj = arr[i];
        const property = propName(tagObj);
        let newJpath = "";
        if (jPath === void 0) newJpath = property;
        else newJpath = jPath + "." + property;
        if (property === options.textNodeName) {
          if (text2 === void 0) text2 = tagObj[property];
          else text2 += "" + tagObj[property];
        } else if (property === void 0) {
          continue;
        } else if (tagObj[property]) {
          let val = compress(tagObj[property], options, newJpath);
          const isLeaf = isLeafTag(val, options);
          if (tagObj[":@"]) {
            assignAttributes(val, tagObj[":@"], newJpath, options);
          } else if (Object.keys(val).length === 1 && val[options.textNodeName] !== void 0 && !options.alwaysCreateTextNode) {
            val = val[options.textNodeName];
          } else if (Object.keys(val).length === 0) {
            if (options.alwaysCreateTextNode) val[options.textNodeName] = "";
            else val = "";
          }
          if (compressedObj[property] !== void 0 && compressedObj.hasOwnProperty(property)) {
            if (!Array.isArray(compressedObj[property])) {
              compressedObj[property] = [compressedObj[property]];
            }
            compressedObj[property].push(val);
          } else {
            if (options.isArray(property, newJpath, isLeaf)) {
              compressedObj[property] = [val];
            } else {
              compressedObj[property] = val;
            }
          }
        }
      }
      if (typeof text2 === "string") {
        if (text2.length > 0) compressedObj[options.textNodeName] = text2;
      } else if (text2 !== void 0) compressedObj[options.textNodeName] = text2;
      return compressedObj;
    }
    __name(compress, "compress");
    function propName(obj) {
      const keys = Object.keys(obj);
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        if (key !== ":@") return key;
      }
    }
    __name(propName, "propName");
    function assignAttributes(obj, attrMap, jpath, options) {
      if (attrMap) {
        const keys = Object.keys(attrMap);
        const len = keys.length;
        for (let i = 0; i < len; i++) {
          const atrrName = keys[i];
          if (options.isArray(atrrName, jpath + "." + atrrName, true, true)) {
            obj[atrrName] = [attrMap[atrrName]];
          } else {
            obj[atrrName] = attrMap[atrrName];
          }
        }
      }
    }
    __name(assignAttributes, "assignAttributes");
    function isLeafTag(obj, options) {
      const { textNodeName } = options;
      const propCount = Object.keys(obj).length;
      if (propCount === 0) {
        return true;
      }
      if (propCount === 1 && (obj[textNodeName] || typeof obj[textNodeName] === "boolean" || obj[textNodeName] === 0)) {
        return true;
      }
      return false;
    }
    __name(isLeafTag, "isLeafTag");
    exports.prettify = prettify;
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/xmlparser/XMLParser.js
var require_XMLParser = __commonJS({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/xmlparser/XMLParser.js"(exports, module) {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var { buildOptions } = require_OptionsBuilder();
    var OrderedObjParser = require_OrderedObjParser();
    var { prettify } = require_node2json();
    var validator = require_validator();
    var XMLParser2 = class {
      static {
        __name(this, "XMLParser");
      }
      constructor(options) {
        this.externalEntities = {};
        this.options = buildOptions(options);
      }
      /**
       * Parse XML dats to JS object 
       * @param {string|Buffer} xmlData 
       * @param {boolean|Object} validationOption 
       */
      parse(xmlData, validationOption) {
        if (typeof xmlData === "string") {
        } else if (xmlData.toString) {
          xmlData = xmlData.toString();
        } else {
          throw new Error("XML data is accepted in String or Bytes[] form.");
        }
        if (validationOption) {
          if (validationOption === true) validationOption = {};
          const result = validator.validate(xmlData, validationOption);
          if (result !== true) {
            throw Error(`${result.err.msg}:${result.err.line}:${result.err.col}`);
          }
        }
        const orderedObjParser = new OrderedObjParser(this.options);
        orderedObjParser.addExternalEntities(this.externalEntities);
        const orderedResult = orderedObjParser.parseXml(xmlData);
        if (this.options.preserveOrder || orderedResult === void 0) return orderedResult;
        else return prettify(orderedResult, this.options);
      }
      /**
       * Add Entity which is not by default supported by this library
       * @param {string} key 
       * @param {string} value 
       */
      addEntity(key, value) {
        if (value.indexOf("&") !== -1) {
          throw new Error("Entity value can't have '&'");
        } else if (key.indexOf("&") !== -1 || key.indexOf(";") !== -1) {
          throw new Error("An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'");
        } else if (value === "&") {
          throw new Error("An entity with value '&' is not permitted");
        } else {
          this.externalEntities[key] = value;
        }
      }
    };
    module.exports = XMLParser2;
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/xmlbuilder/orderedJs2Xml.js
var require_orderedJs2Xml = __commonJS({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/xmlbuilder/orderedJs2Xml.js"(exports, module) {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var EOL = "\n";
    function toXml(jArray, options) {
      let indentation = "";
      if (options.format && options.indentBy.length > 0) {
        indentation = EOL;
      }
      return arrToStr(jArray, options, "", indentation);
    }
    __name(toXml, "toXml");
    function arrToStr(arr, options, jPath, indentation) {
      let xmlStr = "";
      let isPreviousElementTag = false;
      if (!Array.isArray(arr)) {
        if (arr !== void 0 && arr !== null) {
          let text2 = arr.toString();
          text2 = replaceEntitiesValue(text2, options);
          return text2;
        }
        return "";
      }
      for (let i = 0; i < arr.length; i++) {
        const tagObj = arr[i];
        const tagName = propName(tagObj);
        if (tagName === void 0) continue;
        let newJPath = "";
        if (jPath.length === 0) newJPath = tagName;
        else newJPath = `${jPath}.${tagName}`;
        if (tagName === options.textNodeName) {
          let tagText = tagObj[tagName];
          if (!isStopNode(newJPath, options)) {
            tagText = options.tagValueProcessor(tagName, tagText);
            tagText = replaceEntitiesValue(tagText, options);
          }
          if (isPreviousElementTag) {
            xmlStr += indentation;
          }
          xmlStr += tagText;
          isPreviousElementTag = false;
          continue;
        } else if (tagName === options.cdataPropName) {
          if (isPreviousElementTag) {
            xmlStr += indentation;
          }
          xmlStr += `<![CDATA[${tagObj[tagName][0][options.textNodeName]}]]>`;
          isPreviousElementTag = false;
          continue;
        } else if (tagName === options.commentPropName) {
          xmlStr += indentation + `<!--${tagObj[tagName][0][options.textNodeName]}-->`;
          isPreviousElementTag = true;
          continue;
        } else if (tagName[0] === "?") {
          const attStr2 = attr_to_str(tagObj[":@"], options);
          const tempInd = tagName === "?xml" ? "" : indentation;
          let piTextNodeName = tagObj[tagName][0][options.textNodeName];
          piTextNodeName = piTextNodeName.length !== 0 ? " " + piTextNodeName : "";
          xmlStr += tempInd + `<${tagName}${piTextNodeName}${attStr2}?>`;
          isPreviousElementTag = true;
          continue;
        }
        let newIdentation = indentation;
        if (newIdentation !== "") {
          newIdentation += options.indentBy;
        }
        const attStr = attr_to_str(tagObj[":@"], options);
        const tagStart = indentation + `<${tagName}${attStr}`;
        const tagValue = arrToStr(tagObj[tagName], options, newJPath, newIdentation);
        if (options.unpairedTags.indexOf(tagName) !== -1) {
          if (options.suppressUnpairedNode) xmlStr += tagStart + ">";
          else xmlStr += tagStart + "/>";
        } else if ((!tagValue || tagValue.length === 0) && options.suppressEmptyNode) {
          xmlStr += tagStart + "/>";
        } else if (tagValue && tagValue.endsWith(">")) {
          xmlStr += tagStart + `>${tagValue}${indentation}</${tagName}>`;
        } else {
          xmlStr += tagStart + ">";
          if (tagValue && indentation !== "" && (tagValue.includes("/>") || tagValue.includes("</"))) {
            xmlStr += indentation + options.indentBy + tagValue + indentation;
          } else {
            xmlStr += tagValue;
          }
          xmlStr += `</${tagName}>`;
        }
        isPreviousElementTag = true;
      }
      return xmlStr;
    }
    __name(arrToStr, "arrToStr");
    function propName(obj) {
      const keys = Object.keys(obj);
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;
        if (key !== ":@") return key;
      }
    }
    __name(propName, "propName");
    function attr_to_str(attrMap, options) {
      let attrStr = "";
      if (attrMap && !options.ignoreAttributes) {
        for (let attr in attrMap) {
          if (!Object.prototype.hasOwnProperty.call(attrMap, attr)) continue;
          let attrVal = options.attributeValueProcessor(attr, attrMap[attr]);
          attrVal = replaceEntitiesValue(attrVal, options);
          if (attrVal === true && options.suppressBooleanAttributes) {
            attrStr += ` ${attr.substr(options.attributeNamePrefix.length)}`;
          } else {
            attrStr += ` ${attr.substr(options.attributeNamePrefix.length)}="${attrVal}"`;
          }
        }
      }
      return attrStr;
    }
    __name(attr_to_str, "attr_to_str");
    function isStopNode(jPath, options) {
      jPath = jPath.substr(0, jPath.length - options.textNodeName.length - 1);
      let tagName = jPath.substr(jPath.lastIndexOf(".") + 1);
      for (let index in options.stopNodes) {
        if (options.stopNodes[index] === jPath || options.stopNodes[index] === "*." + tagName) return true;
      }
      return false;
    }
    __name(isStopNode, "isStopNode");
    function replaceEntitiesValue(textValue, options) {
      if (textValue && textValue.length > 0 && options.processEntities) {
        for (let i = 0; i < options.entities.length; i++) {
          const entity = options.entities[i];
          textValue = textValue.replace(entity.regex, entity.val);
        }
      }
      return textValue;
    }
    __name(replaceEntitiesValue, "replaceEntitiesValue");
    module.exports = toXml;
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/xmlbuilder/json2xml.js
var require_json2xml = __commonJS({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/xmlbuilder/json2xml.js"(exports, module) {
    "use strict";
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var buildFromOrderedJs = require_orderedJs2Xml();
    var getIgnoreAttributesFn = require_ignoreAttributes();
    var defaultOptions = {
      attributeNamePrefix: "@_",
      attributesGroupName: false,
      textNodeName: "#text",
      ignoreAttributes: true,
      cdataPropName: false,
      format: false,
      indentBy: "  ",
      suppressEmptyNode: false,
      suppressUnpairedNode: true,
      suppressBooleanAttributes: true,
      tagValueProcessor: /* @__PURE__ */ __name(function(key, a) {
        return a;
      }, "tagValueProcessor"),
      attributeValueProcessor: /* @__PURE__ */ __name(function(attrName, a) {
        return a;
      }, "attributeValueProcessor"),
      preserveOrder: false,
      commentPropName: false,
      unpairedTags: [],
      entities: [
        { regex: new RegExp("&", "g"), val: "&amp;" },
        //it must be on top
        { regex: new RegExp(">", "g"), val: "&gt;" },
        { regex: new RegExp("<", "g"), val: "&lt;" },
        { regex: new RegExp("'", "g"), val: "&apos;" },
        { regex: new RegExp('"', "g"), val: "&quot;" }
      ],
      processEntities: true,
      stopNodes: [],
      // transformTagName: false,
      // transformAttributeName: false,
      oneListGroup: false
    };
    function Builder(options) {
      this.options = Object.assign({}, defaultOptions, options);
      if (this.options.ignoreAttributes === true || this.options.attributesGroupName) {
        this.isAttribute = function() {
          return false;
        };
      } else {
        this.ignoreAttributesFn = getIgnoreAttributesFn(this.options.ignoreAttributes);
        this.attrPrefixLen = this.options.attributeNamePrefix.length;
        this.isAttribute = isAttribute;
      }
      this.processTextOrObjNode = processTextOrObjNode;
      if (this.options.format) {
        this.indentate = indentate;
        this.tagEndChar = ">\n";
        this.newLine = "\n";
      } else {
        this.indentate = function() {
          return "";
        };
        this.tagEndChar = ">";
        this.newLine = "";
      }
    }
    __name(Builder, "Builder");
    Builder.prototype.build = function(jObj) {
      if (this.options.preserveOrder) {
        return buildFromOrderedJs(jObj, this.options);
      } else {
        if (Array.isArray(jObj) && this.options.arrayNodeName && this.options.arrayNodeName.length > 1) {
          jObj = {
            [this.options.arrayNodeName]: jObj
          };
        }
        return this.j2x(jObj, 0, []).val;
      }
    };
    Builder.prototype.j2x = function(jObj, level, ajPath) {
      let attrStr = "";
      let val = "";
      const jPath = ajPath.join(".");
      for (let key in jObj) {
        if (!Object.prototype.hasOwnProperty.call(jObj, key)) continue;
        if (typeof jObj[key] === "undefined") {
          if (this.isAttribute(key)) {
            val += "";
          }
        } else if (jObj[key] === null) {
          if (this.isAttribute(key)) {
            val += "";
          } else if (key === this.options.cdataPropName) {
            val += "";
          } else if (key[0] === "?") {
            val += this.indentate(level) + "<" + key + "?" + this.tagEndChar;
          } else {
            val += this.indentate(level) + "<" + key + "/" + this.tagEndChar;
          }
        } else if (jObj[key] instanceof Date) {
          val += this.buildTextValNode(jObj[key], key, "", level);
        } else if (typeof jObj[key] !== "object") {
          const attr = this.isAttribute(key);
          if (attr && !this.ignoreAttributesFn(attr, jPath)) {
            attrStr += this.buildAttrPairStr(attr, "" + jObj[key]);
          } else if (!attr) {
            if (key === this.options.textNodeName) {
              let newval = this.options.tagValueProcessor(key, "" + jObj[key]);
              val += this.replaceEntitiesValue(newval);
            } else {
              val += this.buildTextValNode(jObj[key], key, "", level);
            }
          }
        } else if (Array.isArray(jObj[key])) {
          const arrLen = jObj[key].length;
          let listTagVal = "";
          let listTagAttr = "";
          for (let j = 0; j < arrLen; j++) {
            const item = jObj[key][j];
            if (typeof item === "undefined") {
            } else if (item === null) {
              if (key[0] === "?") val += this.indentate(level) + "<" + key + "?" + this.tagEndChar;
              else val += this.indentate(level) + "<" + key + "/" + this.tagEndChar;
            } else if (typeof item === "object") {
              if (this.options.oneListGroup) {
                const result = this.j2x(item, level + 1, ajPath.concat(key));
                listTagVal += result.val;
                if (this.options.attributesGroupName && item.hasOwnProperty(this.options.attributesGroupName)) {
                  listTagAttr += result.attrStr;
                }
              } else {
                listTagVal += this.processTextOrObjNode(item, key, level, ajPath);
              }
            } else {
              if (this.options.oneListGroup) {
                let textValue = this.options.tagValueProcessor(key, item);
                textValue = this.replaceEntitiesValue(textValue);
                listTagVal += textValue;
              } else {
                listTagVal += this.buildTextValNode(item, key, "", level);
              }
            }
          }
          if (this.options.oneListGroup) {
            listTagVal = this.buildObjectNode(listTagVal, key, listTagAttr, level);
          }
          val += listTagVal;
        } else {
          if (this.options.attributesGroupName && key === this.options.attributesGroupName) {
            const Ks = Object.keys(jObj[key]);
            const L = Ks.length;
            for (let j = 0; j < L; j++) {
              attrStr += this.buildAttrPairStr(Ks[j], "" + jObj[key][Ks[j]]);
            }
          } else {
            val += this.processTextOrObjNode(jObj[key], key, level, ajPath);
          }
        }
      }
      return { attrStr, val };
    };
    Builder.prototype.buildAttrPairStr = function(attrName, val) {
      val = this.options.attributeValueProcessor(attrName, "" + val);
      val = this.replaceEntitiesValue(val);
      if (this.options.suppressBooleanAttributes && val === "true") {
        return " " + attrName;
      } else return " " + attrName + '="' + val + '"';
    };
    function processTextOrObjNode(object, key, level, ajPath) {
      const result = this.j2x(object, level + 1, ajPath.concat(key));
      if (object[this.options.textNodeName] !== void 0 && Object.keys(object).length === 1) {
        return this.buildTextValNode(object[this.options.textNodeName], key, result.attrStr, level);
      } else {
        return this.buildObjectNode(result.val, key, result.attrStr, level);
      }
    }
    __name(processTextOrObjNode, "processTextOrObjNode");
    Builder.prototype.buildObjectNode = function(val, key, attrStr, level) {
      if (val === "") {
        if (key[0] === "?") return this.indentate(level) + "<" + key + attrStr + "?" + this.tagEndChar;
        else {
          return this.indentate(level) + "<" + key + attrStr + this.closeTag(key) + this.tagEndChar;
        }
      } else {
        let tagEndExp = "</" + key + this.tagEndChar;
        let piClosingChar = "";
        if (key[0] === "?") {
          piClosingChar = "?";
          tagEndExp = "";
        }
        if ((attrStr || attrStr === "") && val.indexOf("<") === -1) {
          return this.indentate(level) + "<" + key + attrStr + piClosingChar + ">" + val + tagEndExp;
        } else if (this.options.commentPropName !== false && key === this.options.commentPropName && piClosingChar.length === 0) {
          return this.indentate(level) + `<!--${val}-->` + this.newLine;
        } else {
          return this.indentate(level) + "<" + key + attrStr + piClosingChar + this.tagEndChar + val + this.indentate(level) + tagEndExp;
        }
      }
    };
    Builder.prototype.closeTag = function(key) {
      let closeTag = "";
      if (this.options.unpairedTags.indexOf(key) !== -1) {
        if (!this.options.suppressUnpairedNode) closeTag = "/";
      } else if (this.options.suppressEmptyNode) {
        closeTag = "/";
      } else {
        closeTag = `></${key}`;
      }
      return closeTag;
    };
    Builder.prototype.buildTextValNode = function(val, key, attrStr, level) {
      if (this.options.cdataPropName !== false && key === this.options.cdataPropName) {
        return this.indentate(level) + `<![CDATA[${val}]]>` + this.newLine;
      } else if (this.options.commentPropName !== false && key === this.options.commentPropName) {
        return this.indentate(level) + `<!--${val}-->` + this.newLine;
      } else if (key[0] === "?") {
        return this.indentate(level) + "<" + key + attrStr + "?" + this.tagEndChar;
      } else {
        let textValue = this.options.tagValueProcessor(key, val);
        textValue = this.replaceEntitiesValue(textValue);
        if (textValue === "") {
          return this.indentate(level) + "<" + key + attrStr + this.closeTag(key) + this.tagEndChar;
        } else {
          return this.indentate(level) + "<" + key + attrStr + ">" + textValue + "</" + key + this.tagEndChar;
        }
      }
    };
    Builder.prototype.replaceEntitiesValue = function(textValue) {
      if (textValue && textValue.length > 0 && this.options.processEntities) {
        for (let i = 0; i < this.options.entities.length; i++) {
          const entity = this.options.entities[i];
          textValue = textValue.replace(entity.regex, entity.val);
        }
      }
      return textValue;
    };
    function indentate(level) {
      return this.options.indentBy.repeat(level);
    }
    __name(indentate, "indentate");
    function isAttribute(name) {
      if (name.startsWith(this.options.attributeNamePrefix) && name !== this.options.textNodeName) {
        return name.substr(this.attrPrefixLen);
      } else {
        return false;
      }
    }
    __name(isAttribute, "isAttribute");
    module.exports = Builder;
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/fxp.js
var require_fxp = __commonJS({
  "../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/fast-xml-parser/src/fxp.js"(exports, module) {
    "use strict";
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var validator = require_validator();
    var XMLParser2 = require_XMLParser();
    var XMLBuilder = require_json2xml();
    module.exports = {
      XMLParser: XMLParser2,
      XMLValidator: validator,
      XMLBuilder
    };
  }
});

// ../shared/plex-client.ts
function toArray(value) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}
function getRequiredEnv(env2, name) {
  const value = env2[name];
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}
function cachePrefix(env2) {
  return `${env2.PLEX_URL ?? "missing-url"}::${env2.PLEX_COLLECTION_ID ?? env2.PLEX_COLLECTION_TITLE ?? "no-collection"}`;
}
function normalizeBaseUrl(raw) {
  const url = new URL(raw);
  if (!url.pathname.endsWith("/")) url.pathname += "/";
  return url;
}
function plexFetchTimeoutMs(env2) {
  const configured2 = Number(env2.PLEX_FETCH_TIMEOUT_MS);
  if (!Number.isFinite(configured2) || configured2 <= 0) return DEFAULT_PLEX_FETCH_TIMEOUT_MS;
  return Math.max(1e3, Math.min(3e4, Math.trunc(configured2)));
}
async function fetchWithTimeout(input, init, timeoutMs) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(input, {
      ...init,
      signal: controller.signal
    });
  } catch (error3) {
    if (error3 instanceof Error && error3.name === "AbortError") {
      throw new Error(`Plex request timed out after ${timeoutMs}ms`);
    }
    throw error3;
  } finally {
    clearTimeout(timeout);
  }
}
async function cached(key, ttlMs, fn) {
  const now = Date.now();
  const existing = cache.get(key);
  if (existing && existing.expiresAt > now) return existing.value;
  const value = await fn();
  cache.set(key, { expiresAt: now + ttlMs, value });
  return value;
}
function parseNumber(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value !== "string" && typeof value !== "boolean") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}
function parseString(value) {
  if (typeof value === "string") return value.length ? value : null;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return null;
}
function pickFirstString(obj, keys) {
  for (const key of keys) {
    const value = parseString(obj[key]);
    if (value) return value;
  }
  return null;
}
function pickFirstNumber(obj, keys) {
  for (const key of keys) {
    const value = parseNumber(obj[key]);
    if (value != null) return value;
  }
  return null;
}
function parseUnixTimestamp(value) {
  const parsed = parseNumber(value);
  if (parsed == null) return null;
  const timestamp = parsed > 1e12 ? parsed : parsed * 1e3;
  const date = new Date(timestamp);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}
function parseDurationMinutes(value) {
  const milliseconds = parseNumber(value);
  if (milliseconds == null) return null;
  return Math.max(1, Math.round(milliseconds / 6e4));
}
function extractEntryId(entry) {
  const raw = pickFirstString(entry, ["@_ratingKey", "ratingKey"]) ?? pickFirstString(entry, ["@_key", "key"]);
  if (!raw) return null;
  const match2 = raw.match(/\/(\d+)(?:\/items)?(?:[/?#].*)?$/);
  return match2?.[1] ?? raw;
}
function extractTags(entry, key) {
  return toArray(entry[key]).map((tag) => pickFirstString(tag, ["@_tag", "tag", "@_title", "title"])).filter((tag) => Boolean(tag));
}
function getMediaContainerEntries(parsed) {
  const mediaContainer = parsed.MediaContainer ?? parsed;
  return [
    ...toArray(mediaContainer?.Metadata),
    ...toArray(mediaContainer?.Video),
    ...toArray(mediaContainer?.Directory)
  ];
}
function mapPreviewItem(entry) {
  const id = extractEntryId(entry);
  const title2 = pickFirstString(entry, ["@_title", "title", "@_originalTitle", "originalTitle"]);
  if (!id || !title2) return null;
  return {
    id,
    title: title2,
    year: pickFirstNumber(entry, ["@_year", "year"]),
    rating: pickFirstNumber(entry, [
      "@_audienceRating",
      "audienceRating",
      "@_rating",
      "rating",
      "@_userRating",
      "userRating"
    ]),
    posterPath: pickFirstString(entry, ["@_thumb", "thumb", "@_parentThumb", "parentThumb", "@_art", "art"]),
    seasons: pickFirstNumber(entry, ["@_childCount", "childCount"])
  };
}
function mapCollectionSummary(entry) {
  const id = extractEntryId(entry);
  const title2 = pickFirstString(entry, ["@_title", "title"]);
  if (!id || !title2) return null;
  return {
    id,
    title: title2,
    summary: pickFirstString(entry, ["@_summary", "summary"]),
    posterPath: pickFirstString(entry, ["@_thumb", "thumb", "@_composite", "composite"]),
    artPath: pickFirstString(entry, ["@_art", "art"]),
    itemCount: pickFirstNumber(entry, ["@_childCount", "childCount"]),
    updatedAt: parseUnixTimestamp(entry["@_updatedAt"] ?? entry.updatedAt)
  };
}
function mapCollectionMovie(entry) {
  const id = extractEntryId(entry);
  const title2 = pickFirstString(entry, ["@_title", "title", "@_originalTitle", "originalTitle"]);
  if (!id || !title2) return null;
  return {
    id,
    title: title2,
    year: pickFirstNumber(entry, ["@_year", "year"]),
    rating: pickFirstNumber(entry, [
      "@_audienceRating",
      "audienceRating",
      "@_rating",
      "rating",
      "@_userRating",
      "userRating"
    ]),
    posterPath: pickFirstString(entry, ["@_thumb", "thumb", "@_parentThumb", "parentThumb", "@_art", "art"]),
    summary: pickFirstString(entry, ["@_summary", "summary", "@_tagline", "tagline"]),
    durationMinutes: parseDurationMinutes(entry["@_duration"] ?? entry.duration),
    genres: extractTags(entry, "Genre"),
    contentRating: pickFirstString(entry, ["@_contentRating", "contentRating"]),
    studio: pickFirstString(entry, ["@_studio", "studio"]) ?? extractTags(entry, "Studio")[0] ?? null
  };
}
function mapLibraryShow(entry) {
  const item = mapCollectionMovie(entry);
  if (!item) return null;
  return {
    id: item.id,
    title: item.title,
    year: item.year,
    rating: item.rating,
    posterPath: item.posterPath,
    summary: item.summary,
    genres: item.genres,
    seasons: pickFirstNumber(entry, ["@_childCount", "childCount"]),
    contentRating: item.contentRating,
    studio: item.studio
  };
}
async function plexRequest2(env2, pathname, params) {
  const baseUrl = normalizeBaseUrl(getRequiredEnv(env2, "PLEX_URL"));
  const token = getRequiredEnv(env2, "PLEX_TOKEN");
  const url = new URL(pathname.replace(/^\//, ""), baseUrl);
  url.searchParams.set("X-Plex-Token", token);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      url.searchParams.set(key, String(value));
    }
  }
  const res = await fetchWithTimeout(url, {
    headers: {
      Accept: "application/json, text/xml, application/xml;q=0.9, */*;q=0.8"
    }
  }, plexFetchTimeoutMs(env2));
  if (!res.ok) {
    const body = await res.text().catch(() => "") || res.statusText;
    throw new Error(`Plex request failed (${res.status}): ${body}`);
  }
  const contentType = res.headers.get("content-type") || "";
  const text2 = await res.text();
  if (contentType.includes("application/json")) {
    return JSON.parse(text2);
  }
  return parser.parse(text2);
}
async function plexFetchImage(env2, path, options = {}) {
  const baseUrl = normalizeBaseUrl(getRequiredEnv(env2, "PLEX_URL"));
  const token = getRequiredEnv(env2, "PLEX_TOKEN");
  const safePath = path.startsWith("/") ? path : `/${path}`;
  const width = options.width;
  const height = options.height;
  const url = width || height ? (() => {
    const transcodeUrl = new URL("photo/:/transcode", baseUrl);
    if (width) transcodeUrl.searchParams.set("width", String(width));
    if (height) transcodeUrl.searchParams.set("height", String(height));
    transcodeUrl.searchParams.set("minSize", "1");
    transcodeUrl.searchParams.set("upscale", "1");
    transcodeUrl.searchParams.set("url", safePath);
    return transcodeUrl;
  })() : new URL(safePath.slice(1), baseUrl);
  url.searchParams.set("X-Plex-Token", token);
  return fetchWithTimeout(url, {}, plexFetchTimeoutMs(env2));
}
async function getPlexSections(env2) {
  const key = `${cachePrefix(env2)}::sections`;
  return cached(key, 6e4, async () => {
    const parsed = await plexRequest2(env2, "/library/sections");
    const mediaContainer = parsed.MediaContainer ?? parsed;
    const directories = toArray(mediaContainer?.Directory);
    return directories.map((directory) => ({
      key: pickFirstString(directory, ["@_key", "key"]) ?? "",
      title: pickFirstString(directory, ["@_title", "title"]) ?? "",
      type: pickFirstString(directory, ["@_type", "type"]) ?? ""
    })).filter(
      (directory) => directory.key && directory.title && (directory.type === "movie" || directory.type === "show")
    );
  });
}
async function resolveSectionId(env2, forType) {
  const envKey = forType === "tv" ? "PLEX_TV_SECTION_ID" : "PLEX_MOVIE_SECTION_ID";
  const explicit = env2[envKey]?.trim();
  if (explicit) return explicit;
  const sections = await getPlexSections(env2);
  const desired = forType === "tv" ? "show" : "movie";
  const desiredTitle = DEFAULT_LIBRARY_TITLES[forType].toLowerCase();
  const matchingSections = sections.filter((section) => section.type === desired);
  const match2 = matchingSections.find((section) => section.title.trim().toLowerCase() === desiredTitle) ?? matchingSections[0];
  if (!match2) {
    throw new Error(`Could not auto-detect Plex ${forType} library. Set ${envKey} to the library section id.`);
  }
  return match2.key;
}
async function resolveAnimeSectionId(env2, forType) {
  const envKey = forType === "tv" ? "PLEX_ANIME_TV_SECTION_ID" : "PLEX_ANIME_MOVIE_SECTION_ID";
  const explicit = env2[envKey]?.trim();
  if (explicit) return explicit;
  const sections = await getPlexSections(env2);
  const desired = forType === "tv" ? "show" : "movie";
  const matchingSections = sections.filter(
    (section) => section.type === desired && /anime/i.test(section.title)
  );
  const preferredTitles = forType === "tv" ? ["anime shows", "anime tv", "anime"] : ["anime movies", "anime films", "anime"];
  const match2 = preferredTitles.map(
    (title2) => matchingSections.find((section) => section.title.trim().toLowerCase() === title2)
  ).find(Boolean) ?? matchingSections[0];
  if (!match2) {
    throw new Error(
      `Could not auto-detect the Plex anime ${forType} library. Set ${envKey} to its library section id.`
    );
  }
  return match2.key;
}
async function resolveCountSectionIds(env2, forType) {
  return [await resolveSectionId(env2, forType)];
}
async function getLibrarySectionItemCount(env2, type, sectionId) {
  const plexType = type === "tv" ? 2 : 1;
  const key = `${cachePrefix(env2)}::libraryCount:${type}:${sectionId}`;
  return cached(key, 6e4, async () => {
    const parsed = await plexRequest2(env2, `/library/sections/${sectionId}/all`, {
      type: plexType,
      "X-Plex-Container-Start": 0,
      "X-Plex-Container-Size": 1
    });
    const mediaContainer = parsed.MediaContainer ?? parsed;
    const total = pickFirstNumber(mediaContainer, ["@_totalSize", "totalSize", "@_size", "size"]) ?? getMediaContainerEntries(parsed).length;
    return total;
  });
}
async function getLibraryItemCount(env2, type) {
  const sectionIds = await resolveCountSectionIds(env2, type);
  const counts = await Promise.all(
    sectionIds.map((sectionId) => getLibrarySectionItemCount(env2, type, sectionId))
  );
  return counts.reduce((total, count4) => total + count4, 0);
}
async function getPlexLibraryCounts(env2) {
  const safeCount = /* @__PURE__ */ __name(async (type) => {
    try {
      return await getLibraryItemCount(env2, type);
    } catch {
      return null;
    }
  }, "safeCount");
  const [movies, shows] = await Promise.all([safeCount("movie"), safeCount("tv")]);
  return { movies, shows };
}
async function getTopRated(env2, options) {
  const { type, limit } = options;
  const sectionId = await resolveSectionId(env2, type);
  const plexType = type === "tv" ? 2 : 1;
  const key = `${cachePrefix(env2)}::topRated:${type}:${limit}:${sectionId}`;
  return cached(key, 6e4, async () => {
    const parsed = await plexRequest2(env2, `/library/sections/${sectionId}/all`, {
      type: plexType,
      sort: "audienceRating:desc",
      "X-Plex-Container-Start": 0,
      "X-Plex-Container-Size": limit
    });
    return getMediaContainerEntries(parsed).map(mapPreviewItem).filter((item) => Boolean(item)).slice(0, limit);
  });
}
function normalizeLibraryLimit(limit) {
  if (limit == null || !Number.isFinite(limit)) return null;
  return Math.max(1, Math.min(1e4, Math.trunc(limit)));
}
async function getPlexMovies(env2, options = {}) {
  const sectionId = options.sectionId ?? await resolveSectionId(env2, "movie");
  const limit = normalizeLibraryLimit(options.limit);
  const key = `${cachePrefix(env2)}::movies:${sectionId}:${limit ?? "all"}`;
  return cached(key, 6e4, async () => {
    const pageSize = 200;
    const items = [];
    let start2 = 0;
    let totalSize = null;
    while (true) {
      const remaining = limit == null ? pageSize : Math.min(pageSize, limit - items.length);
      if (remaining <= 0) break;
      const parsed = await plexRequest2(env2, `/library/sections/${sectionId}/all`, {
        type: 1,
        "X-Plex-Container-Start": start2,
        "X-Plex-Container-Size": remaining
      });
      const mediaContainer = parsed.MediaContainer ?? parsed;
      const pageItems = getMediaContainerEntries(parsed).map(mapCollectionMovie).filter((item) => Boolean(item));
      items.push(...pageItems);
      totalSize = pickFirstNumber(mediaContainer, ["@_totalSize", "totalSize"]) ?? totalSize;
      if (pageItems.length === 0) break;
      start2 += pageItems.length;
      if (limit != null && items.length >= limit) break;
      if (totalSize != null && start2 >= totalSize) break;
      if (pageItems.length < remaining) break;
    }
    return items;
  });
}
async function getPlexShows(env2, options = {}) {
  const sectionId = options.sectionId ?? await resolveSectionId(env2, "tv");
  const limit = normalizeLibraryLimit(options.limit);
  const key = `${cachePrefix(env2)}::shows:${sectionId}:${limit ?? "all"}`;
  return cached(key, 6e4, async () => {
    const pageSize = 200;
    const items = [];
    let start2 = 0;
    let totalSize = null;
    while (true) {
      const remaining = limit == null ? pageSize : Math.min(pageSize, limit - items.length);
      if (remaining <= 0) break;
      const parsed = await plexRequest2(env2, `/library/sections/${sectionId}/all`, {
        type: 2,
        "X-Plex-Container-Start": start2,
        "X-Plex-Container-Size": remaining
      });
      const mediaContainer = parsed?.MediaContainer ?? parsed;
      const pageItems = getMediaContainerEntries(parsed).map(mapLibraryShow).filter((item) => Boolean(item));
      items.push(...pageItems);
      totalSize = pickFirstNumber(mediaContainer, ["@_totalSize", "totalSize"]) ?? totalSize;
      if (pageItems.length === 0) break;
      start2 += pageItems.length;
      if (limit != null && items.length >= limit) break;
      if (totalSize != null && start2 >= totalSize) break;
      if (pageItems.length < remaining) break;
    }
    return items;
  });
}
async function getPlexAnimeMovies(env2, options = {}) {
  const sectionId = await resolveAnimeSectionId(env2, "movie");
  return getPlexMovies(env2, { ...options, sectionId });
}
async function getPlexAnimeShows(env2, options = {}) {
  const sectionId = await resolveAnimeSectionId(env2, "tv");
  return getPlexShows(env2, { ...options, sectionId });
}
async function getPlexCollections(env2, options = {}) {
  const sectionId = options.sectionId ?? await resolveSectionId(env2, "movie");
  const key = `${cachePrefix(env2)}::collections:${sectionId}`;
  return cached(key, 6e4, async () => {
    const parsed = await plexRequest2(env2, `/library/sections/${sectionId}/collections`);
    return getMediaContainerEntries(parsed).map(mapCollectionSummary).filter((collection) => Boolean(collection));
  });
}
async function getCollectionMetadata(env2, collectionId) {
  const key = `${cachePrefix(env2)}::collectionMeta:${collectionId}`;
  return cached(key, 6e4, async () => {
    const parsed = await plexRequest2(env2, `/library/metadata/${collectionId}`);
    const [entry] = getMediaContainerEntries(parsed);
    return entry ? mapCollectionSummary(entry) : null;
  });
}
async function getCollectionItems(env2, collectionId) {
  const key = `${cachePrefix(env2)}::collectionItems:${collectionId}`;
  return cached(key, 6e4, async () => {
    const pageSize = 100;
    const items = [];
    let start2 = 0;
    let totalSize = null;
    while (true) {
      const parsed = await plexRequest2(env2, `/library/collections/${collectionId}/items`, {
        "X-Plex-Container-Start": start2,
        "X-Plex-Container-Size": pageSize
      });
      const mediaContainer = parsed.MediaContainer ?? parsed;
      const pageItems = getMediaContainerEntries(parsed).map(mapCollectionMovie).filter((item) => Boolean(item));
      items.push(...pageItems);
      totalSize = pickFirstNumber(mediaContainer, ["@_totalSize", "totalSize"]) ?? totalSize;
      if (pageItems.length === 0) break;
      start2 += pageItems.length;
      if (totalSize != null && start2 >= totalSize) break;
      if (pageItems.length < pageSize) break;
    }
    return items;
  });
}
function normalizeLimit(limit) {
  if (limit == null || !Number.isFinite(limit)) return null;
  return Math.max(1, Math.min(500, Math.trunc(limit)));
}
function normalizeText(value) {
  const normalized3 = value?.trim();
  return normalized3 ? normalized3 : null;
}
async function resolveFeaturedCollectionTarget(env2, options) {
  const desiredId = normalizeText(options.collectionId ?? env2.PLEX_COLLECTION_ID);
  const desiredTitle = normalizeText(options.collectionTitle ?? env2.PLEX_COLLECTION_TITLE);
  if (!desiredId && !desiredTitle) {
    throw new Error("Set PLEX_COLLECTION_ID or PLEX_COLLECTION_TITLE to choose which Plex collection to display.");
  }
  const collections = await getPlexCollections(env2);
  if (desiredId) {
    const summary2 = collections.find((collection) => collection.id === desiredId) ?? null;
    return { collectionId: desiredId, summary: summary2 };
  }
  const summary = collections.find((collection) => collection.title.trim().toLowerCase() === desiredTitle.toLowerCase()) ?? null;
  if (!summary) {
    throw new Error(`Could not find Plex collection '${desiredTitle}'. Check /api/plex/collections or set PLEX_COLLECTION_ID.`);
  }
  return { collectionId: summary.id, summary };
}
async function getFeaturedCollection(env2, options = {}) {
  const { collectionId, summary } = await resolveFeaturedCollectionTarget(env2, options);
  const limit = normalizeLimit(options.limit);
  const [metadata, allItems] = await Promise.all([
    summary ? Promise.resolve(summary) : getCollectionMetadata(env2, collectionId),
    getCollectionItems(env2, collectionId)
  ]);
  const resolvedSummary = metadata ?? summary;
  const items = limit == null ? allItems : allItems.slice(0, limit);
  return {
    id: collectionId,
    title: resolvedSummary?.title ?? normalizeText(options.collectionTitle ?? env2.PLEX_COLLECTION_TITLE) ?? "Featured Collection",
    summary: resolvedSummary?.summary ?? null,
    posterPath: resolvedSummary?.posterPath ?? null,
    artPath: resolvedSummary?.artPath ?? null,
    itemCount: resolvedSummary?.itemCount ?? allItems.length,
    updatedAt: resolvedSummary?.updatedAt ?? null,
    items
  };
}
var import_fast_xml_parser, parser, cache, DEFAULT_PLEX_FETCH_TIMEOUT_MS, DEFAULT_LIBRARY_TITLES;
var init_plex_client = __esm({
  "../shared/plex-client.ts"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    import_fast_xml_parser = __toESM(require_fxp(), 1);
    parser = new import_fast_xml_parser.XMLParser({
      ignoreAttributes: false
    });
    cache = /* @__PURE__ */ new Map();
    DEFAULT_PLEX_FETCH_TIMEOUT_MS = 8e3;
    DEFAULT_LIBRARY_TITLES = {
      movie: "Movies",
      tv: "Shows"
    };
    __name(toArray, "toArray");
    __name(getRequiredEnv, "getRequiredEnv");
    __name(cachePrefix, "cachePrefix");
    __name(normalizeBaseUrl, "normalizeBaseUrl");
    __name(plexFetchTimeoutMs, "plexFetchTimeoutMs");
    __name(fetchWithTimeout, "fetchWithTimeout");
    __name(cached, "cached");
    __name(parseNumber, "parseNumber");
    __name(parseString, "parseString");
    __name(pickFirstString, "pickFirstString");
    __name(pickFirstNumber, "pickFirstNumber");
    __name(parseUnixTimestamp, "parseUnixTimestamp");
    __name(parseDurationMinutes, "parseDurationMinutes");
    __name(extractEntryId, "extractEntryId");
    __name(extractTags, "extractTags");
    __name(getMediaContainerEntries, "getMediaContainerEntries");
    __name(mapPreviewItem, "mapPreviewItem");
    __name(mapCollectionSummary, "mapCollectionSummary");
    __name(mapCollectionMovie, "mapCollectionMovie");
    __name(mapLibraryShow, "mapLibraryShow");
    __name(plexRequest2, "plexRequest");
    __name(plexFetchImage, "plexFetchImage");
    __name(getPlexSections, "getPlexSections");
    __name(resolveSectionId, "resolveSectionId");
    __name(resolveAnimeSectionId, "resolveAnimeSectionId");
    __name(resolveCountSectionIds, "resolveCountSectionIds");
    __name(getLibrarySectionItemCount, "getLibrarySectionItemCount");
    __name(getLibraryItemCount, "getLibraryItemCount");
    __name(getPlexLibraryCounts, "getPlexLibraryCounts");
    __name(getTopRated, "getTopRated");
    __name(normalizeLibraryLimit, "normalizeLibraryLimit");
    __name(getPlexMovies, "getPlexMovies");
    __name(getPlexShows, "getPlexShows");
    __name(getPlexAnimeMovies, "getPlexAnimeMovies");
    __name(getPlexAnimeShows, "getPlexAnimeShows");
    __name(getPlexCollections, "getPlexCollections");
    __name(getCollectionMetadata, "getCollectionMetadata");
    __name(getCollectionItems, "getCollectionItems");
    __name(normalizeLimit, "normalizeLimit");
    __name(normalizeText, "normalizeText");
    __name(resolveFeaturedCollectionTarget, "resolveFeaturedCollectionTarget");
    __name(getFeaturedCollection, "getFeaturedCollection");
  }
});

// _lib/pages.ts
function json(data, init = {}) {
  const headers = new Headers(init.headers);
  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json; charset=utf-8");
  }
  return new Response(JSON.stringify(data), {
    ...init,
    headers
  });
}
function errorMessage(error3, fallback) {
  return error3 instanceof Error ? error3.message : fallback;
}
function cloneWithHeader(response, name, value) {
  const headers = new Headers(response.headers);
  headers.set(name, value);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}
function cachedJsonResponse(data, cacheStatus) {
  return json(data, {
    headers: {
      "Cache-Control": "public, max-age=60, s-maxage=86400, stale-while-revalidate=86400",
      "X-PlexPoint-Cache": cacheStatus,
      "X-PlexPoint-Cached-At": (/* @__PURE__ */ new Date()).toISOString()
    }
  });
}
async function cachedJson(context2, options) {
  const cache2 = await caches.open(options.cacheName);
  const cacheUrl = new URL(String(options.cacheKey));
  cacheUrl.searchParams.set("__plexpoint_cache", PLEX_API_CACHE_VERSION);
  const cacheKey = new Request(cacheUrl.toString(), { method: "GET" });
  const cached2 = await cache2.match(cacheKey);
  if (cached2) {
    context2.waitUntil(
      options.load().then((data) => cache2.put(cacheKey, cachedJsonResponse(data, "refresh"))).catch(() => void 0)
    );
    return cloneWithHeader(cached2, "X-PlexPoint-Cache", "hit");
  }
  try {
    const data = await options.load();
    const response = cachedJsonResponse(data, "miss");
    context2.waitUntil(cache2.put(cacheKey, response.clone()));
    return response;
  } catch (error3) {
    return json(
      {
        message: errorMessage(error3, options.fallbackMessage)
      },
      { status: 501 }
    );
  }
}
var PLEX_API_CACHE_VERSION;
var init_pages = __esm({
  "_lib/pages.ts"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    PLEX_API_CACHE_VERSION = "v4-optional-limit-parsing";
    __name(json, "json");
    __name(errorMessage, "errorMessage");
    __name(cloneWithHeader, "cloneWithHeader");
    __name(cachedJsonResponse, "cachedJsonResponse");
    __name(cachedJson, "cachedJson");
  }
});

// api/plex/anime-movies.ts
async function onRequestGet(context2) {
  const url = new URL(context2.request.url);
  const limitParam = url.searchParams.get("limit");
  const limitRaw = limitParam == null ? NaN : Number(limitParam);
  const limit = Number.isFinite(limitRaw) ? Math.max(1, Math.min(1e4, Math.trunc(limitRaw))) : void 0;
  return cachedJson(context2, {
    cacheName: "plex-api",
    cacheKey: context2.request.url,
    load: /* @__PURE__ */ __name(() => getPlexAnimeMovies(context2.env, { limit }), "load"),
    fallbackMessage: "The Plex anime movies library is not configured"
  });
}
var init_anime_movies = __esm({
  "api/plex/anime-movies.ts"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_plex_client();
    init_pages();
    __name(onRequestGet, "onRequestGet");
  }
});

// api/plex/anime-shows.ts
async function onRequestGet2(context2) {
  const url = new URL(context2.request.url);
  const limitParam = url.searchParams.get("limit");
  const limitRaw = limitParam == null ? NaN : Number(limitParam);
  const limit = Number.isFinite(limitRaw) ? Math.max(1, Math.min(1e4, Math.trunc(limitRaw))) : void 0;
  return cachedJson(context2, {
    cacheName: "plex-api",
    cacheKey: context2.request.url,
    load: /* @__PURE__ */ __name(() => getPlexAnimeShows(context2.env, { limit }), "load"),
    fallbackMessage: "The Plex anime shows library is not configured"
  });
}
var init_anime_shows = __esm({
  "api/plex/anime-shows.ts"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_plex_client();
    init_pages();
    __name(onRequestGet2, "onRequestGet");
  }
});

// api/plex/collections.ts
async function onRequestGet3(context2) {
  const url = new URL(context2.request.url);
  const sectionId = url.searchParams.get("sectionId") ?? void 0;
  return cachedJson(context2, {
    cacheName: "plex-api",
    cacheKey: context2.request.url,
    load: /* @__PURE__ */ __name(() => getPlexCollections(context2.env, { sectionId }), "load"),
    fallbackMessage: "Plex integration not configured (set PLEX_URL and PLEX_TOKEN)"
  });
}
var init_collections = __esm({
  "api/plex/collections.ts"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_plex_client();
    init_pages();
    __name(onRequestGet3, "onRequestGet");
  }
});

// api/plex/counts.ts
async function onRequestGet4(context2) {
  return cachedJson(context2, {
    cacheName: "plex-api",
    cacheKey: context2.request.url,
    load: /* @__PURE__ */ __name(() => getPlexLibraryCounts(context2.env), "load"),
    fallbackMessage: "Plex integration not configured (set PLEX_URL and PLEX_TOKEN)"
  });
}
var init_counts = __esm({
  "api/plex/counts.ts"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_plex_client();
    init_pages();
    __name(onRequestGet4, "onRequestGet");
  }
});

// api/plex/featured-collection.ts
async function onRequestGet5(context2) {
  const url = new URL(context2.request.url);
  const collectionId = url.searchParams.get("id") ?? void 0;
  const collectionTitle = url.searchParams.get("title") ?? void 0;
  const limitParam = url.searchParams.get("limit");
  const limitRaw = limitParam == null ? NaN : Number(limitParam);
  const limit = Number.isFinite(limitRaw) ? Math.max(1, Math.min(500, Math.trunc(limitRaw))) : void 0;
  return cachedJson(context2, {
    cacheName: "plex-api",
    cacheKey: context2.request.url,
    load: /* @__PURE__ */ __name(() => getFeaturedCollection(context2.env, {
      collectionId,
      collectionTitle,
      limit
    }), "load"),
    fallbackMessage: "Plex integration not configured (set PLEX_URL, PLEX_TOKEN, and a collection id or title)"
  });
}
var init_featured_collection = __esm({
  "api/plex/featured-collection.ts"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_plex_client();
    init_pages();
    __name(onRequestGet5, "onRequestGet");
  }
});

// api/plex/image.ts
async function onRequestGet6(context2) {
  try {
    const url = new URL(context2.request.url);
    const path = url.searchParams.get("path");
    if (typeof path !== "string" || !path.startsWith("/")) {
      return json({ message: "Query param 'path' must be a Plex path starting with '/'" }, { status: 400 });
    }
    const widthRaw = Number(url.searchParams.get("w"));
    const heightRaw = Number(url.searchParams.get("h"));
    const width = Number.isFinite(widthRaw) && widthRaw > 0 ? Math.max(40, Math.min(2e3, Math.trunc(widthRaw))) : void 0;
    const height = Number.isFinite(heightRaw) && heightRaw > 0 ? Math.max(40, Math.min(2e3, Math.trunc(heightRaw))) : void 0;
    const cacheKey = new Request(url.toString(), context2.request);
    const cache2 = await caches.open("plex-images");
    const cached2 = await cache2.match(cacheKey);
    if (cached2) return cached2;
    const upstream = await plexFetchImage(context2.env, path, { width, height });
    if (!upstream.ok) {
      const body = await upstream.text().catch(() => "") || upstream.statusText;
      return new Response(body, {
        status: upstream.status,
        headers: upstream.headers
      });
    }
    const headers = new Headers(upstream.headers);
    headers.set("Cache-Control", "public, max-age=604800, stale-while-revalidate=86400, immutable");
    const response = new Response(upstream.body, {
      status: upstream.status,
      headers
    });
    context2.waitUntil(cache2.put(cacheKey, response.clone()));
    return response;
  } catch (error3) {
    return json(
      {
        message: errorMessage(error3, "Plex integration not configured (set PLEX_URL and PLEX_TOKEN)")
      },
      { status: 501 }
    );
  }
}
var init_image = __esm({
  "api/plex/image.ts"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_plex_client();
    init_pages();
    __name(onRequestGet6, "onRequestGet");
  }
});

// api/plex/movies.ts
async function onRequestGet7(context2) {
  const url = new URL(context2.request.url);
  const limitParam = url.searchParams.get("limit");
  const limitRaw = limitParam == null ? NaN : Number(limitParam);
  const limit = Number.isFinite(limitRaw) ? Math.max(1, Math.min(1e4, Math.trunc(limitRaw))) : void 0;
  return cachedJson(context2, {
    cacheName: "plex-api",
    cacheKey: context2.request.url,
    load: /* @__PURE__ */ __name(() => getPlexMovies(context2.env, { limit }), "load"),
    fallbackMessage: "Plex integration not configured (set PLEX_URL and PLEX_TOKEN)"
  });
}
var init_movies = __esm({
  "api/plex/movies.ts"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_plex_client();
    init_pages();
    __name(onRequestGet7, "onRequestGet");
  }
});

// api/plex/sections.ts
async function onRequestGet8(context2) {
  return cachedJson(context2, {
    cacheName: "plex-api",
    cacheKey: context2.request.url,
    load: /* @__PURE__ */ __name(() => getPlexSections(context2.env), "load"),
    fallbackMessage: "Plex integration not configured (set PLEX_URL and PLEX_TOKEN)"
  });
}
var init_sections = __esm({
  "api/plex/sections.ts"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_plex_client();
    init_pages();
    __name(onRequestGet8, "onRequestGet");
  }
});

// api/plex/shows.ts
async function onRequestGet9(context2) {
  const url = new URL(context2.request.url);
  const limitParam = url.searchParams.get("limit");
  const limitRaw = limitParam == null ? NaN : Number(limitParam);
  const limit = Number.isFinite(limitRaw) ? Math.max(1, Math.min(1e4, Math.trunc(limitRaw))) : void 0;
  return cachedJson(context2, {
    cacheName: "plex-api",
    cacheKey: context2.request.url,
    load: /* @__PURE__ */ __name(() => getPlexShows(context2.env, { limit }), "load"),
    fallbackMessage: "Plex integration not configured (set PLEX_URL and PLEX_TOKEN)"
  });
}
var init_shows = __esm({
  "api/plex/shows.ts"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_plex_client();
    init_pages();
    __name(onRequestGet9, "onRequestGet");
  }
});

// api/plex/status.ts
function configured(value) {
  return Boolean(value && value.trim().length > 0);
}
function publicMessage(error3) {
  if (!(error3 instanceof Error)) {
    return "Cloudflare could not reach Plex.";
  }
  if (error3.message.startsWith("Missing required env var:")) {
    return error3.message;
  }
  return "Cloudflare could not reach Plex. Check that PLEX_URL is reachable from Cloudflare and PLEX_TOKEN is valid.";
}
async function onRequestGet10(context2) {
  const startedAt = Date.now();
  const envStatus = {
    plexUrl: configured(context2.env.PLEX_URL),
    plexToken: configured(context2.env.PLEX_TOKEN),
    movieSectionId: configured(context2.env.PLEX_MOVIE_SECTION_ID),
    tvSectionId: configured(context2.env.PLEX_TV_SECTION_ID),
    collectionId: configured(context2.env.PLEX_COLLECTION_ID),
    collectionTitle: configured(context2.env.PLEX_COLLECTION_TITLE)
  };
  try {
    const [sections, counts] = await Promise.all([
      getPlexSections(context2.env),
      getPlexLibraryCounts(context2.env)
    ]);
    return json({
      ok: true,
      reachable: true,
      env: envStatus,
      sections: {
        movies: sections.filter((section) => section.type === "movie").length,
        shows: sections.filter((section) => section.type === "show").length
      },
      counts,
      durationMs: Date.now() - startedAt
    });
  } catch (error3) {
    return json(
      {
        ok: false,
        reachable: false,
        env: envStatus,
        message: publicMessage(error3),
        durationMs: Date.now() - startedAt
      },
      { status: 503 }
    );
  }
}
var init_status = __esm({
  "api/plex/status.ts"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_plex_client();
    init_pages();
    __name(configured, "configured");
    __name(publicMessage, "publicMessage");
    __name(onRequestGet10, "onRequestGet");
  }
});

// api/plex/top-rated.ts
async function onRequestGet11(context2) {
  const url = new URL(context2.request.url);
  const typeParam = String(url.searchParams.get("type") ?? "tv").toLowerCase();
  const type = typeParam === "movie" ? "movie" : "tv";
  const limitParam = url.searchParams.get("limit");
  const limitRaw = limitParam == null ? NaN : Number(limitParam);
  const limit = Number.isFinite(limitRaw) ? Math.max(1, Math.min(30, Math.trunc(limitRaw))) : 12;
  return cachedJson(context2, {
    cacheName: "plex-api",
    cacheKey: context2.request.url,
    load: /* @__PURE__ */ __name(() => getTopRated(context2.env, { type, limit }), "load"),
    fallbackMessage: "Plex integration not configured (set PLEX_URL and PLEX_TOKEN)"
  });
}
var init_top_rated = __esm({
  "api/plex/top-rated.ts"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_plex_client();
    init_pages();
    __name(onRequestGet11, "onRequestGet");
  }
});

// ../assets/portal-content.js
var defaultLinks, defaultArticles;
var init_portal_content = __esm({
  "../assets/portal-content.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    defaultLinks = [
      { id: "plex", title: "Open Plex", description: "Your next movie night starts here.", url: "https://app.plex.tv/" },
      { id: "requests", title: "Request a movie or show", description: "Find something new and send a request through Overseerr.", url: "https://request.plexpoint.uk/" },
      { id: "library", title: "Browse the library", description: "Explore the movies and shows available on PlexPoint.", url: "/movies" },
      { id: "setup", title: "Device setup guides", description: "Get comfortable on your TV, phone, tablet or computer.", url: "/#tutorials" },
      { id: "install", title: "Install Plex", description: "Find the Plex application for your device.", url: "https://www.plex.tv/apps-devices/" }
    ];
    defaultArticles = [
      {
        slug: "install-plex",
        title: "Install Plex on your device",
        category: "Getting started",
        summary: "Set up Plex on a TV, phone, tablet or computer.",
        body_markdown: "## Choose your device\n1. Open the application store on your device and search for Plex. You can also use the Install Plex link in Services to find supported devices.\n2. Install and open the Plex application. On a computer, you can use Open Plex in your web browser instead.\n3. Sign in with the Plex account you use for PlexPoint.\n\n## Find PlexPoint\nOpen the library or More menu and look for the libraries shared with your account. Pin the libraries you use most often. Menu names can vary between devices.\n\nIf you cannot see the shared libraries, follow the missing-library guide or contact Jacob."
      },
      {
        slug: "sign-in-to-plex",
        title: "Sign in to Plex",
        category: "Getting started",
        summary: "Use the right Plex account and connect your TV.",
        body_markdown: "## On a phone or computer\n1. Open the Plex application or choose Open Plex from Services.\n2. Sign in with the account that received your PlexPoint library invitation.\n3. Accept the library invitation if it is still pending, then reopen the application.\n\n## On a television\nFollow the sign-in instructions displayed by the Plex application. If it shows a link code, visit the address shown on the TV using your phone or computer and enter that code.\n\nYour Plex account and the My PlexPoint customer portal are separate. Creating a portal account will not automatically create a Plex account or grant library access."
      },
      {
        slug: "request-content",
        title: "Request a movie or TV show",
        category: "Requests",
        summary: "Search, request and follow progress through Overseerr.",
        body_markdown: "## Send a request\n1. Check the PlexPoint library to see whether the title is already available.\n2. Open Request a movie or show in Services and sign in to Overseerr using your Plex account.\n3. Search for the exact title and check its release year. For a show, select the seasons you want.\n4. Submit the request and check its status in Overseerr.\n\n## What happens next?\nRequest allowances and processing priority depend on your subscription tier. A request is not a guarantee of immediate availability. Check your existing request before submitting a duplicate.\n\nIf Overseerr does not recognise your account or you cannot submit a request, contact Jacob."
      },
      {
        slug: "missing-library",
        title: "I cannot see the PlexPoint library",
        category: "Troubleshooting",
        summary: "Check your invitation, account and pinned libraries.",
        body_markdown: "## Check these first\n1. Confirm that you are signed in to the Plex account that received the invitation.\n2. Check whether the library invitation still needs to be accepted.\n3. Open the More or library menu. The shared libraries may be available but not pinned to your home screen.\n4. Close and reopen Plex. Try the web application to see whether the same problem happens there.\n\n## Still missing?\nContact Jacob with your Plex username and the device you are using. Ask for your library invitation and subscription status to be checked. An available public website does not necessarily mean the Plex server is reachable."
      },
      {
        slug: "playback-help",
        title: "Buffering or playback problems",
        category: "Troubleshooting",
        summary: "Narrow down the problem before requesting help.",
        body_markdown: "## Try a few quick checks\n1. Try another movie or episode to see whether the problem affects one title or everything.\n2. Restart the Plex application and check for application updates.\n3. Check your network connection. Try a wired connection or move closer to your Wi-Fi router where possible.\n4. If your connection is struggling, try a lower playback quality in Plex.\n5. Try another device or the Plex web application.\n\n## Ask for help\nInclude the title, episode if relevant, device, approximate time of the problem and any error message. The Contact support section helps you prepare a message."
      },
      {
        slug: "payments-and-renewals",
        title: "Payments and subscription renewals",
        category: "Membership",
        summary: "Understand manual payments, confirmation and renewal dates.",
        body_markdown: "## Payments are confirmed manually\nPlexPoint currently uses manual payment confirmation. Paying by bank transfer or Revolut does not automatically update access or renew a subscription.\n\nCheck the current plan price and payment instructions on the main PlexPoint website. Include the requested payment reference or plan name and contact Jacob so the payment can be matched to your membership.\n\n## Payment and subscription status are different\nA payment awaiting confirmation has not yet been confirmed by the administrator. An expired subscription means its access period has ended. A confirmed payment and a subscription extension are separate records.\n\nIf you have paid but your access has not been updated, contact Jacob with the plan, payment date and reference. Account-specific payment history is not available in this portal preview."
      }
    ];
  }
});

// ../assets/portal-utils.js
function publicHref(value) {
  if (typeof value !== "string" || !value || value !== value.trim() || /[\s\\\u0000-\u001f\u007f]/.test(value)) return null;
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}
function normalizeContent(content) {
  if (!content || !Array.isArray(content.links) || !Array.isArray(content.articles)) {
    throw new TypeError("Invalid portal content");
  }
  const text2 = /* @__PURE__ */ __name((value, limit) => typeof value === "string" && value.trim().length > 0 && value.length <= limit, "text");
  const seenLinks = /* @__PURE__ */ new Set();
  const seenArticles = /* @__PURE__ */ new Set();
  return {
    links: content.links.filter((link) => {
      if (!link || !text2(link.id, 100) || seenLinks.has(link.id) || !text2(link.title, 160) || !text2(link.description, 1e3) || !publicHref(link.url)) return false;
      seenLinks.add(link.id);
      return true;
    }).map(({ id, title: title2, description, url }) => ({ id, title: title2, description, url: publicHref(url) })),
    articles: content.articles.filter((article) => {
      if (!article || typeof article.slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug) || article.slug.length > 100 || seenArticles.has(article.slug) || !text2(article.title, 160) || !text2(article.summary, 1e3) || !text2(article.category, 80) || !text2(article.body_markdown, 5e4)) return false;
      seenArticles.add(article.slug);
      return true;
    }).map(({ slug, title: title2, summary, category, body_markdown }) => ({ slug, title: title2, summary, category, body_markdown }))
  };
}
var init_portal_utils = __esm({
  "../assets/portal-utils.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    __name(publicHref, "publicHref");
    __name(normalizeContent, "normalizeContent");
  }
});

// ../shared/portal/content.js
async function loadPublicContent(database) {
  if (!database) {
    return { ...normalizeContent({ links: defaultLinks, articles: defaultArticles }), source: "bundled" };
  }
  const [links, articles] = await Promise.all([
    database.prepare(publicContentQueries.links).all(),
    database.prepare(publicContentQueries.articles).all()
  ]);
  if (links.success === false || articles.success === false) throw new Error("Content query failed");
  return { ...normalizeContent({ links: links.results, articles: articles.results }), source: "database" };
}
async function publicContentResponse(env2) {
  try {
    return Response.json(await loadPublicContent(env2.PORTAL_DB), {
      headers: { "Cache-Control": "public, max-age=60", "X-Content-Type-Options": "nosniff" }
    });
  } catch {
    return Response.json({ message: "Updated guides are temporarily unavailable." }, {
      status: 503,
      headers: { "Cache-Control": "no-store" }
    });
  }
}
var publicContentQueries;
var init_content = __esm({
  "../shared/portal/content.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_portal_content();
    init_portal_utils();
    publicContentQueries = {
      links: "SELECT id, title, description, url FROM service_links WHERE enabled = 1 ORDER BY sort_order, title LIMIT 100",
      articles: "SELECT slug, title, summary, body_markdown, category FROM help_articles WHERE published = 1 ORDER BY sort_order, title LIMIT 200"
    };
    __name(loadPublicContent, "loadPublicContent");
    __name(publicContentResponse, "publicContentResponse");
  }
});

// api/portal/content.js
async function onRequestGet12(context2) {
  return publicContentResponse(context2.env);
}
var init_content2 = __esm({
  "api/portal/content.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_content();
    __name(onRequestGet12, "onRequestGet");
  }
});

// ../shared/portal/newsletter.js
async function hashNewsletterToken(token) {
  const digest2 = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest2), (b) => b.toString(16).padStart(2, "0")).join("");
}
function page(title2, content, status = 200, extra = {}) {
  const preview = title2 === "Unsubscribe preview" || title2 === "Preview complete";
  const isSuccess = title2 === "Preview complete" || title2 === "Unsubscribe request processed";
  const symbol = isSuccess ? '<path d="m5 12 4 4L19 6"/>' : '<rect x="3.5" y="5.5" width="17" height="13" rx="3"/><path d="m5 7 7 5 7-5"/>';
  return new Response(`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark"><title>${title2} | PlexPoint</title>
<style>
:root{color-scheme:dark;--bg:#101218;--card:#1a1e27;--text:#f5f6f9;--sub:#bac2cf;--line:#ffffff21;--accent:#ffb266}
*{box-sizing:border-box}
body{margin:0;min-height:100svh;display:grid;place-items:center;padding:24px 16px;color:var(--text);font:16px/1.55 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:radial-gradient(ellipse at 50% -12%,#3a2c24 0,transparent 48%),var(--bg)}
main{width:min(100%,520px);padding:clamp(23px,5vw,42px);background:linear-gradient(145deg,#242731,var(--card) 60%);border:1px solid var(--line);border-radius:24px;box-shadow:0 22px 70px #0004}
.brand{display:flex;align-items:center;gap:10px;margin:0 0 24px;color:var(--text);font-size:15px;font-weight:750;letter-spacing:-.02em}
.brand-mark{width:10px;height:10px;background:var(--accent);border-radius:3px;transform:rotate(-12deg);box-shadow:0 0 17px #ffb26640}
.eyebrow{margin:0 0 8px;color:var(--accent);text-transform:uppercase;font-weight:750;font-size:11px;letter-spacing:.16em}
.symbol{width:48px;height:48px;margin:0 0 17px;display:grid;place-items:center;border:1px solid #ffb26645;border-radius:14px;color:var(--accent);background:#ffb26613}
.symbol svg{width:24px;height:24px}
h1{margin:0 0 12px;font-size:clamp(27px,6vw,38px);line-height:1.12;letter-spacing:-.045em;text-wrap:balance}
.copy p{margin:0 0 16px;color:var(--sub)}
.copy p:last-child{margin-bottom:0}
form{margin:23px 0 0}
button{min-height:46px;border:1px solid transparent;border-radius:12px;padding:10px 17px;background:var(--accent);color:#25170b;font:inherit;font-weight:750;cursor:pointer}
button:hover{background:#ffc88e}
footer{margin-top:26px;padding-top:15px;border-top:1px solid var(--line);font-size:14px}
footer a{display:inline-block;padding:4px 0;color:var(--sub);text-decoration:none}
footer a:hover{color:var(--text);text-decoration:underline}
a:focus-visible,button:focus-visible{outline:3px solid #f9f4ed;outline-offset:4px}
@media(max-width:420px){body{place-items:start center;padding-top:26px}main{border-radius:18px}button{width:100%}}
</style></head>
<body><main aria-labelledby="page-title">
<div class="brand"><span class="brand-mark" aria-hidden="true"></span>PlexPoint Weekly</div>
<div class="symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${symbol}</svg></div>
<p class="eyebrow">${preview ? "Preview \xB7 no changes" : "Email preferences"}</p>
<h1 id="page-title">${title2}</h1><div class="copy">${content}</div>
<footer><a href="/">\u2190 Back to PlexPoint</a></footer></main></body></html>`, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store, private",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
      "Referrer-Policy": "no-referrer",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      ...extra
    }
  });
}
async function unsubscribeResponse(request, env2) {
  if (!["GET", "HEAD", "POST"].includes(request.method)) {
    return page("Method not allowed", "", 405, { Allow: "GET, HEAD, POST" });
  }
  const params = new URL(request.url).searchParams;
  if (params.has("preview")) {
    if (params.getAll("preview").length !== 1 || params.get("preview") !== "1" || params.has("t")) {
      return page("This preview link isn\u2019t valid", "", 400);
    }
    if (request.method === "POST") {
      return page("Preview complete", "<p>This was a demo. No subscription or preferences were changed.</p>");
    }
    const response = page("Unsubscribe preview", `<p>Try the unsubscribe button below. This preview won\u2019t change any subscriptions or account settings.</p><form method="post" action="${PATH}?preview=1"><button type="submit">Try unsubscribe</button></form>`);
    if (request.method === "HEAD") return new Response(null, { status: response.status, headers: response.headers });
    return response;
  }
  const token = params.get("t") ?? "";
  if (params.getAll("t").length !== 1 || !TOKEN.test(token)) {
    return page("This link isn\u2019t valid", "<p>Use the Unsubscribe link from your PlexPoint Weekly email.</p>", 400);
  }
  if (request.method === "GET" || request.method === "HEAD") {
    const response = page("Unsubscribe from PlexPoint Weekly?", `<p>This only stops the weekly newsletter. Your Plex account and membership won\u2019t change.</p><form method="post" action="${PATH}?t=${token}"><input type="hidden" name="${OPTION}" value="One-Click"><button type="submit">Unsubscribe</button></form>`);
    if (request.method === "HEAD") return new Response(null, { status: response.status, headers: response.headers });
    return response;
  }
  if (!/^(application\/x-www-form-urlencoded|multipart\/form-data)(?:;|$)/i.test(request.headers.get("content-type") || "")) {
    return page("Invalid request", "<p>Please use the button in the email.</p>", 400);
  }
  const reader = request.body?.getReader();
  if (!reader) return page("Invalid request", "", 400);
  let size = 0;
  const chunks = [];
  for (; ; ) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 4096) {
      await reader.cancel();
      return page("Request too large", "", 413);
    }
    chunks.push(value);
  }
  let form;
  try {
    form = await new Response(new Blob(chunks), {
      headers: { "content-type": request.headers.get("content-type") }
    }).formData();
  } catch {
    return page("Invalid request", "", 400);
  }
  if (form.getAll(OPTION).length !== 1 || form.get(OPTION) !== "One-Click") {
    return page("Invalid request", "<p>Please use the button in the email.</p>", 400);
  }
  try {
    const hash = await hashNewsletterToken(token);
    await env2.PORTAL_DB.prepare(
      "UPDATE newsletter_subscriptions SET unsubscribed_at = MAX(subscribed_at, ?1) WHERE unsubscribe_token_hash = ?2 AND unsubscribed_at IS NULL"
    ).bind(Date.now(), hash).run();
  } catch {
    return page("Couldn\u2019t update your preference", "<p>Please try the link again later. We can\u2019t confirm that you\u2019ve been unsubscribed.</p>", 503);
  }
  return page("Unsubscribe request processed", "<p>If this link was linked to an active subscription, you\u2019ll no longer receive PlexPoint Weekly. Your membership is unchanged.</p>");
}
var TOKEN, PATH, OPTION;
var init_newsletter = __esm({
  "../shared/portal/newsletter.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    TOKEN = /^[A-Za-z0-9_-]{43}$/;
    PATH = "/api/newsletter/unsubscribe";
    OPTION = "List-Unsubscribe";
    __name(hashNewsletterToken, "hashNewsletterToken");
    __name(page, "page");
    __name(unsubscribeResponse, "unsubscribeResponse");
  }
});

// api/newsletter/unsubscribe.js
async function onRequest8({ request, env: env2 }) {
  return unsubscribeResponse(request, env2);
}
var init_unsubscribe = __esm({
  "api/newsletter/unsubscribe.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_newsletter();
    __name(onRequest8, "onRequest");
  }
});

// ../shared/portal/activity.js
function configuredEndpoint(env2) {
  if (typeof env2.TAUTULLI_API_KEY !== "string" || !/^[a-zA-Z0-9_-]{16,256}$/.test(env2.TAUTULLI_API_KEY)) {
    throw new AuthError(503, "Viewing activity is not configured yet.");
  }
  let url;
  try {
    url = new URL(env2.TAUTULLI_URL || DEFAULT_TAUTULLI_URL);
  } catch {
    throw new AuthError(503, "Viewing activity is not configured yet.");
  }
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) {
    throw new AuthError(503, "Viewing activity is not configured yet.");
  }
  const root = url.pathname.replace(/\/+$/, "");
  url.pathname = root.endsWith("/api/v2") ? root : `${root}/api/v2`;
  return { url, apiKey: env2.TAUTULLI_API_KEY };
}
async function tautulliRequest(config2, command, parameters, fetcher) {
  const url = new URL(config2.url);
  url.searchParams.set("cmd", command);
  for (const [key, value] of Object.entries(parameters)) url.searchParams.set(key, value);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8e3);
  try {
    const send2 = /* @__PURE__ */ __name(async (useQueryKey) => {
      const requestUrl = new URL(url);
      const headers = { Accept: "application/json" };
      if (useQueryKey) requestUrl.searchParams.set("apikey", config2.apiKey);
      else headers["X-Api-Key"] = config2.apiKey;
      const response = await fetcher(requestUrl, {
        headers,
        // Workers supports manual redirects at the edge; the status check below
        // rejects every 3xx so credentials never follow an upstream redirect.
        redirect: "manual",
        signal: controller.signal
      });
      let payload2 = null;
      try {
        payload2 = await response.json();
      } catch {
      }
      return { response, payload: payload2 };
    }, "send");
    let result = await send2(false);
    const message = String(result.payload?.response?.message || "");
    const needsLegacyAuth = [400, 401, 403].includes(result.response.status) || result.response.ok && result.payload?.response?.result !== "success" && /api.?key|unauthori[sz]ed/i.test(message);
    if (needsLegacyAuth) result = await send2(true);
    if (!result.response.ok) throw new Error("upstream status");
    const payload = result.payload;
    if (payload?.response?.result !== "success") throw new Error("upstream response");
    return payload.response.data;
  } finally {
    clearTimeout(timeout);
  }
}
function watchTime(data, range) {
  if (!Array.isArray(data)) return null;
  const row = data.find((entry) => String(entry?.query_days) === range);
  return row ? { seconds: count3(row.total_time), plays: count3(row.total_plays) } : { seconds: 0, plays: 0 };
}
async function tautulliUserId(config2, current, fetcher) {
  const candidate = String(current.tautulli_user_id || current.plex_id || "");
  const fallback = /^[1-9][0-9]{0,19}$/.test(candidate) ? candidate : "";
  try {
    const data = await tautulliRequest(config2, "get_users", {}, fetcher);
    const users = Array.isArray(data) ? data : [];
    const plexUsername = normalized2(current.plex_username);
    const email = normalized2(current.email);
    const match2 = users.find((item) => fallback && String(item?.user_id) === fallback) || users.find((item) => email && normalized2(item?.email) === email) || users.find((item) => plexUsername && [item?.username, item?.friendly_name].some((value) => normalized2(value) === plexUsername));
    const resolved = String(match2?.user_id || "");
    return /^[1-9][0-9]{0,19}$/.test(resolved) ? resolved : fallback;
  } catch (error3) {
    console.warn(JSON.stringify({ event: "tautulli_user_lookup_unavailable", errorType: error3 instanceof Error ? error3.name : typeof error3 }));
    if (fallback) return fallback;
    throw error3;
  }
}
async function activityResponse(request, env2, fetcher = fetch) {
  try {
    const requestUrl = new URL(request.url);
    if (requestUrl.protocol !== "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(requestUrl.hostname)) {
      throw new AuthError(400, "Account access requires HTTPS.");
    }
    if (request.method !== "GET") return reply({ message: "Method not allowed." }, 405, { Allow: "GET" });
    const requestedRange = requestUrl.searchParams.get("range");
    if (requestedRange && requestedRange !== ACTIVITY_RANGE) {
      throw new AuthError(400, "Viewing activity is fixed to the last 7 days.");
    }
    if (!env2.PORTAL_DB) throw new AuthError(503, "Account services are not configured yet. Please try again later.");
    const current = await sessionUser(env2.PORTAL_DB, request);
    if (!current) throw new AuthError(401, "Please sign in to view activity.");
    const config2 = configuredEndpoint(env2);
    const resolvedUserId = await tautulliUserId(config2, current, fetcher);
    const watchData = resolvedUserId ? await tautulliRequest(
      config2,
      "get_user_watch_time_stats",
      { grouping: "1", query_days: ACTIVITY_RANGE, user_id: resolvedUserId },
      fetcher
    ) : null;
    return reply({
      range: ACTIVITY_RANGE,
      periodLabel: ACTIVITY_LABEL,
      // Kept for response compatibility; the retired viewing panel no longer
      // needs two extra home-stat requests on every account-page load.
      popularMovies: [],
      popularShows: [],
      watchTime: resolvedUserId ? watchTime(watchData, ACTIVITY_RANGE) : null
    });
  } catch (error3) {
    if (!(error3 instanceof AuthError)) console.error(JSON.stringify({ event: "tautulli_activity_error", errorType: error3 instanceof Error ? error3.name : typeof error3 }));
    return reply(
      { message: error3 instanceof AuthError ? error3.message : "Viewing activity is temporarily unavailable. Please try again later." },
      error3 instanceof AuthError ? error3.status : 502
    );
  }
}
var DEFAULT_TAUTULLI_URL, ACTIVITY_RANGE, ACTIVITY_LABEL, count3, normalized2;
var init_activity = __esm({
  "../shared/portal/activity.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_auth();
    DEFAULT_TAUTULLI_URL = "https://tautulli.plexpoint.uk";
    ACTIVITY_RANGE = "7";
    ACTIVITY_LABEL = "Last 7 days";
    __name(configuredEndpoint, "configuredEndpoint");
    __name(tautulliRequest, "tautulliRequest");
    count3 = /* @__PURE__ */ __name((value) => {
      const parsed = Number(value);
      return Number.isFinite(parsed) && parsed >= 0 ? Math.floor(parsed) : 0;
    }, "count");
    __name(watchTime, "watchTime");
    normalized2 = /* @__PURE__ */ __name((value) => typeof value === "string" ? value.trim().toLowerCase() : "", "normalized");
    __name(tautulliUserId, "tautulliUserId");
    __name(activityResponse, "activityResponse");
  }
});

// api/portal/activity.js
async function onRequest9({ request, env: env2 }) {
  return activityResponse(request, env2);
}
var init_activity2 = __esm({
  "api/portal/activity.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_activity();
    __name(onRequest9, "onRequest");
  }
});

// api/portal/avatar.js
async function onRequest10({ request, env: env2 }) {
  return avatarResponse(request, env2);
}
var init_avatar = __esm({
  "api/portal/avatar.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_overseerr();
    __name(onRequest10, "onRequest");
  }
});

// api/portal/billing.js
async function onRequest11({ request, env: env2 }) {
  return billingResponse(request, env2);
}
var init_billing3 = __esm({
  "api/portal/billing.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_billing();
    __name(onRequest11, "onRequest");
  }
});

// api/portal/referrals.js
async function onRequest12({ request, env: env2 }) {
  return referralsResponse(request, env2);
}
var init_referrals3 = __esm({
  "api/portal/referrals.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_referrals();
    __name(onRequest12, "onRequest");
  }
});

// api/portal/requests.js
async function onRequest13({ request, env: env2 }) {
  return requestsResponse(request, env2);
}
var init_requests = __esm({
  "api/portal/requests.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_overseerr();
    __name(onRequest13, "onRequest");
  }
});

// ../shared/portal/newsletter-audience.js
function endpointError(status, msg) {
  return new AuthError(status, msg);
}
function json2(data, status = 200, headers = {}) {
  return reply(data, status, { "Cache-Control": "no-store, private", "Referrer-Policy": "no-referrer", ...headers });
}
function secureEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let n = 0; n < a.length; n++) diff |= a.charCodeAt(n) ^ b.charCodeAt(n);
  return diff === 0;
}
function keysReady(env2) {
  return HEX.test(env2.NEWSLETTER_TOKEN_KEY ?? "") && HEX.test(env2.NEWSLETTER_AUDIENCE_TOKEN ?? "") && env2.NEWSLETTER_TOKEN_KEY !== env2.NEWSLETTER_AUDIENCE_TOKEN;
}
function publicEnrollment(env2) {
  return env2.NEWSLETTER_SIGNUP_ENABLED === "true" && keysReady(env2);
}
function pilotOnly(env2) {
  return env2.NEWSLETTER_PILOT_ENABLED === "true" && !publicEnrollment(env2) && keysReady(env2);
}
function canEnroll(env2, email) {
  return publicEnrollment(env2) || pilotOnly(env2) && isAdminEmail(email);
}
function isEligibleEmail(email) {
  return typeof email === "string" && email.length <= 254 && EMAIL.test(email);
}
async function signedToken(env2, type, row) {
  if (!HEX.test(env2.NEWSLETTER_TOKEN_KEY ?? "")) throw endpointError(503, "Newsletter is not configured.");
  const key = await crypto.subtle.importKey(
    "raw",
    Uint8Array.from(env2.NEWSLETTER_TOKEN_KEY.match(/../g), (x) => parseInt(x, 16)),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const payload = JSON.stringify([type, row.user_id, row.email, row.nonce, row.requested_at]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder2.encode(payload)));
  return btoa(String.fromCharCode(...mac)).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
function confirmPage(title2, copy, body = "", status = 200) {
  return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title2} | PlexPoint</title><style>html{color-scheme:light dark}body{font:16px system-ui;line-height:1.5;padding:2rem}main{max-width:32rem;margin:10vh auto;border:1px solid GrayText;border-radius:1rem;padding:1.5rem}button{font:inherit;padding:.65rem 1rem;background:#ffc183;color:#261609;border:0;border-radius:.5rem;cursor:pointer}</style><main><small>PLEXPOINT WEEKLY</small><h1>${title2}</h1><p>${copy}</p>${body}<p><a href="/account/">Back to My PlexPoint</a></p></main></html>`, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store, private",
      "Referrer-Policy": "no-referrer",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex, nofollow, noarchive"
    }
  });
}
async function preferences(request, env2, db, now) {
  const user = await sessionUser(db, request, now);
  if (!user || !isEligibleEmail(user.email)) throw endpointError(401, "Sign in to your PlexPoint account.");
  const email = user.email.toLowerCase();
  const state = /* @__PURE__ */ __name(async () => {
    const current = await db.prepare(`SELECT n.requested_at,n.expires_at,n.confirmed_at,s.unsubscribed_at
      FROM newsletter_consent n LEFT JOIN newsletter_subscriptions s ON s.email=n.email AND s.subscribed_at=n.confirmed_at
      WHERE n.user_id=? AND n.email=?`).bind(user.id, email).first();
    const active = current?.confirmed_at != null && current.unsubscribed_at === null && !!await db.prepare("SELECT 1" + ACTIVE + " WHERE n.user_id=?").bind(user.id).first();
    const pending = current?.confirmed_at === null && current.expires_at > now;
    return json2({ status: active ? "subscribed" : pending ? "pending" : "off", canSubscribe: canEnroll(env2, email) });
  }, "state");
  if (request.method === "GET") return state();
  if (request.method !== "POST") return json2({ message: "Method not allowed." }, 405, { Allow: "GET, POST" });
  const body = await readBody(request);
  if (body.action === "unsubscribe") {
    await db.batch([
      db.prepare(`UPDATE newsletter_subscriptions SET unsubscribed_at=MAX(subscribed_at,?)
        WHERE unsubscribed_at IS NULL AND email IN (SELECT email FROM newsletter_consent WHERE user_id=? AND confirmed_at IS NOT NULL)`).bind(now, user.id),
      db.prepare("DELETE FROM newsletter_consent WHERE user_id=? AND confirmed_at IS NULL").bind(user.id)
    ]);
    return state();
  }
  if (body.action !== "subscribe" || body.consent !== true || Object.keys(body).some((k) => !["action", "consent"].includes(k))) {
    throw endpointError(400, "Explicitly agree to receive PlexPoint Weekly.");
  }
  if (!canEnroll(env2, email)) throw endpointError(503, "Newsletter sign-ups are not open yet.");
  await db.prepare(`INSERT INTO newsletter_consent(user_id,email,nonce,consent_version,requested_at,expires_at)
    SELECT id,lower(email),?,?,?,? FROM users WHERE id=? AND lower(email)=? AND account_status='enabled'
    ON CONFLICT(user_id) DO UPDATE SET email=excluded.email,nonce=excluded.nonce,consent_version=excluded.consent_version,
      requested_at=excluded.requested_at,expires_at=excluded.expires_at,confirmed_at=NULL,confirmation_id=NULL
    WHERE (newsletter_consent.confirmed_at IS NULL AND (newsletter_consent.expires_at<=excluded.requested_at OR newsletter_consent.email<>excluded.email))
      OR (newsletter_consent.confirmed_at IS NOT NULL AND NOT EXISTS (SELECT 1 FROM newsletter_subscriptions s
        WHERE s.email=excluded.email AND s.subscribed_at=newsletter_consent.confirmed_at AND s.unsubscribed_at IS NULL))
    `).bind(randomHex(32), CONSENT_VERSION, now, now + CHALLENGE_TTL, user.id, email).run();
  return state();
}
async function confirmation(request, env2, db, now) {
  if (request.method !== "GET" && request.method !== "POST") return json2({ message: "Method not allowed." }, 405, { Allow: "GET, POST" });
  const url = new URL(request.url);
  const nonce = url.searchParams.get("r") ?? "", token = url.searchParams.get("t") ?? "";
  const unavailable = /* @__PURE__ */ __name(() => confirmPage("This confirmation link is no longer valid", "Sign in to My PlexPoint to make a new request.", "", 400), "unavailable");
  if (!HEX.test(nonce) || !TOKEN2.test(token) || url.searchParams.getAll("r").length !== 1 || url.searchParams.getAll("t").length !== 1) return unavailable();
  if (!publicEnrollment(env2) && !pilotOnly(env2)) return confirmPage("Newsletter sign-ups are paused", "No subscription was changed.", "", 503);
  if (request.method === "GET") return confirmPage(
    "Confirm PlexPoint Weekly",
    "Subscribe to the weekly email about new films and shows. You can unsubscribe at any time.",
    `<form action="${ROOT}confirm?r=${nonce}&amp;t=${token}" method="post"><button type="submit">Confirm subscription</button></form>`
  );
  if (request.headers.get("Origin") !== url.origin || request.headers.get("Sec-Fetch-Site") === "cross-site") return unavailable();
  const row = await db.prepare(ROWS + CONSENT + " WHERE n.nonce=? AND n.confirmed_at IS NULL AND n.expires_at>?").bind(nonce, now).first();
  if (!row || !canEnroll(env2, row.email) || !secureEqual(await signedToken(env2, "confirm", row), token)) return unavailable();
  const confirmationId = randomHex(32);
  const unsubscribeHash = await hashNewsletterToken(await signedToken(env2, "unsubscribe", row));
  const results = await db.batch([
    db.prepare(`UPDATE newsletter_consent SET confirmed_at=?,confirmation_id=?
      WHERE nonce=? AND confirmed_at IS NULL AND expires_at>? AND EXISTS
       (SELECT 1 FROM users u WHERE u.id=newsletter_consent.user_id AND lower(u.email)=newsletter_consent.email AND u.account_status='enabled')`).bind(now, confirmationId, nonce, now),
    db.prepare(`INSERT INTO newsletter_subscriptions(email,unsubscribe_token_hash,subscribed_at,unsubscribed_at)
      SELECT email,?,confirmed_at,NULL FROM newsletter_consent WHERE confirmation_id=?
      ON CONFLICT(email) DO UPDATE SET unsubscribe_token_hash=excluded.unsubscribe_token_hash,
        subscribed_at=excluded.subscribed_at,unsubscribed_at=NULL`).bind(unsubscribeHash, confirmationId)
  ]);
  if (!results[1]?.meta?.changes) return unavailable();
  return confirmPage("Subscription confirmed", "You\u2019re subscribed to PlexPoint Weekly. A separate rollout switch controls when weekly emails begin.");
}
async function audience(request, env2, db, now) {
  const secret = env2.NEWSLETTER_AUDIENCE_TOKEN ?? "";
  const provided = (request.headers.get("Authorization") ?? "").match(/^Bearer ([0-9a-f]{64})$/)?.[1] ?? "";
  if (!HEX.test(secret) || !HEX.test(env2.NEWSLETTER_TOKEN_KEY ?? "") || secret === env2.NEWSLETTER_TOKEN_KEY) {
    throw endpointError(503, "Newsletter audience export is not configured.");
  }
  if (!provided || !secureEqual(await digest(provided), await digest(secret))) throw endpointError(401, "Valid sender credentials are required.");
  const url = new URL(request.url);
  const kind = url.searchParams.get("kind") ?? "weekly";
  const after = url.searchParams.get("after") ?? "";
  const only = url.searchParams.get("id") ?? "";
  if (!["weekly", "verification"].includes(kind) || after && !HEX.test(after) || only && !HEX.test(only) || only && after) {
    throw endpointError(400, "Invalid audience query.");
  }
  const verification = kind === "verification";
  const scoped = pilotOnly(env2);
  if (verification && !publicEnrollment(env2) && !scoped) return json2({ recipients: [], next: null });
  const comparator = only ? "n.nonce=?" : "n.nonce>?";
  const sql = ROWS + (verification ? "" : ",s.unsubscribe_token_hash") + (verification ? CONSENT : ACTIVE) + " WHERE " + comparator + (verification ? " AND n.confirmed_at IS NULL AND n.expires_at>?" : " AND n.confirmed_at IS NOT NULL") + (scoped ? " AND n.email=?" : "") + " ORDER BY n.nonce LIMIT 101";
  const rows = (await db.prepare(sql).bind(only || after, ...verification ? [now] : [], ...scoped ? [ADMIN_EMAIL] : []).all()).results;
  const recipients = await Promise.all(rows.slice(0, 100).map(async (row) => {
    const type = verification ? "confirm" : "unsubscribe";
    const token = await signedToken(env2, type, row);
    if (!verification && !secureEqual(await hashNewsletterToken(token), row.unsubscribe_token_hash)) {
      throw endpointError(503, "A newsletter token could not be verified.");
    }
    if (!isEligibleEmail(row.email)) throw endpointError(503, "A newsletter address is invalid.");
    const link = "https://plexpoint.uk" + ROOT + type + "?" + (verification ? "r=" + row.nonce + "&" : "") + "t=" + token;
    return verification ? { id: row.nonce, email: row.email, expiresAt: row.expires_at, confirmationUrl: link } : { id: row.nonce, email: row.email, unsubscribeUrl: link };
  }));
  return json2({ recipients, next: rows.length > 100 ? rows[99].nonce : null });
}
async function newsletterAudienceResponse(request, env2, action, now = Date.now()) {
  try {
    const url = new URL(request.url);
    if (url.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(url.hostname)) throw endpointError(400, "Newsletter access requires HTTPS.");
    if (!env2.PORTAL_DB) throw endpointError(503, "Newsletter is not configured.");
    const db = env2.PORTAL_DB;
    if (action === "preferences") return await preferences(request, env2, db, now);
    if (action === "confirm") return await confirmation(request, env2, db, now);
    if (!["audience", "summary"].includes(action)) throw endpointError(404, "Not found.");
    if (request.method !== "GET") return json2({ message: "Method not allowed." }, 405, { Allow: "GET" });
    if (action === "audience") return await audience(request, env2, db, now);
    if (request.headers.get("X-PlexPoint-Manager-Session") || request.headers.get("Sec-Fetch-Site") === "cross-site" || request.headers.get("Origin") && request.headers.get("Origin") !== url.origin) throw endpointError(403, "Administrator access is required.");
    const user = await sessionUser(db, request, now);
    if (!user || !isAdminEmail(user.email)) throw endpointError(403, "Administrator access is required.");
    const result = await db.batch([
      db.prepare("SELECT COUNT(*) AS count" + ACTIVE + " WHERE n.confirmed_at IS NOT NULL"),
      db.prepare("SELECT COUNT(*) AS count" + CONSENT + " WHERE n.confirmed_at IS NULL AND n.expires_at>?").bind(now)
    ]);
    return json2({
      active: result[0].results[0].count,
      pending: result[1].results[0].count,
      enrollmentOpen: publicEnrollment(env2)
    });
  } catch (e) {
    if (e instanceof AuthError) return json2({ message: e.message }, e.status);
    return json2({ message: "Newsletter preferences are unavailable." }, 503);
  }
}
var CONSENT_VERSION, CHALLENGE_TTL, HEX, TOKEN2, EMAIL, ROOT, encoder2, CONSENT, ACTIVE, ROWS;
var init_newsletter_audience = __esm({
  "../shared/portal/newsletter-audience.js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_auth();
    init_newsletter();
    CONSENT_VERSION = 1;
    CHALLENGE_TTL = 48 * 60 * 60 * 1e3;
    HEX = /^[0-9a-f]{64}$/;
    TOKEN2 = /^[A-Za-z0-9_-]{43}$/;
    EMAIL = /^[^\s@\x00-\x1f\x7f]+@[^\s@\x00-\x1f\x7f]+\.[^\s@\x00-\x1f\x7f]+$/;
    ROOT = "/api/newsletter/";
    encoder2 = new TextEncoder();
    __name(endpointError, "endpointError");
    __name(json2, "json");
    __name(secureEqual, "secureEqual");
    __name(keysReady, "keysReady");
    __name(publicEnrollment, "publicEnrollment");
    __name(pilotOnly, "pilotOnly");
    __name(canEnroll, "canEnroll");
    __name(isEligibleEmail, "isEligibleEmail");
    __name(signedToken, "signedToken");
    __name(confirmPage, "confirmPage");
    CONSENT = ` FROM newsletter_consent n JOIN users u ON u.id=n.user_id
  AND lower(u.email)=n.email AND u.account_status='enabled' `;
    ACTIVE = CONSENT + ` JOIN newsletter_subscriptions s ON s.email=n.email
  AND s.subscribed_at=n.confirmed_at AND s.unsubscribed_at IS NULL `;
    ROWS = "SELECT n.user_id,n.email,n.nonce,n.requested_at,n.expires_at";
    __name(preferences, "preferences");
    __name(confirmation, "confirmation");
    __name(audience, "audience");
    __name(newsletterAudienceResponse, "newsletterAudienceResponse");
  }
});

// api/newsletter/[action].js
async function onRequest14({ request, env: env2, params }) {
  return newsletterAudienceResponse(request, env2, params.action);
}
var init_action3 = __esm({
  "api/newsletter/[action].js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_newsletter_audience();
    __name(onRequest14, "onRequest");
  }
});

// join/[code].js
async function onRequest15({ request, env: env2, params }) {
  return referralLandingResponse(request, env2, params.code);
}
var init_code = __esm({
  "join/[code].js"() {
    init_functionsRoutes_0_30291958084031445();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_referrals();
    __name(onRequest15, "onRequest");
  }
});

// ../.wrangler/tmp/pages-WyDCZx/functionsRoutes-0.30291958084031445.mjs
var routes;
var init_functionsRoutes_0_30291958084031445 = __esm({
  "../.wrangler/tmp/pages-WyDCZx/functionsRoutes-0.30291958084031445.mjs"() {
    init_billing2();
    init_overseerr_users();
    init_referrals2();
    init_request_credits();
    init_users();
    init_action();
    init_action2();
    init_anime_movies();
    init_anime_shows();
    init_collections();
    init_counts();
    init_featured_collection();
    init_image();
    init_movies();
    init_sections();
    init_shows();
    init_status();
    init_top_rated();
    init_content2();
    init_unsubscribe();
    init_activity2();
    init_avatar();
    init_billing3();
    init_referrals3();
    init_requests();
    init_action3();
    init_code();
    routes = [
      {
        routePath: "/api/portal/admin/billing",
        mountPath: "/api/portal/admin",
        method: "",
        middlewares: [],
        modules: [onRequest]
      },
      {
        routePath: "/api/portal/admin/overseerr-users",
        mountPath: "/api/portal/admin",
        method: "",
        middlewares: [],
        modules: [onRequest2]
      },
      {
        routePath: "/api/portal/admin/referrals",
        mountPath: "/api/portal/admin",
        method: "",
        middlewares: [],
        modules: [onRequest3]
      },
      {
        routePath: "/api/portal/admin/request-credits",
        mountPath: "/api/portal/admin",
        method: "",
        middlewares: [],
        modules: [onRequest4]
      },
      {
        routePath: "/api/portal/admin/users",
        mountPath: "/api/portal/admin",
        method: "",
        middlewares: [],
        modules: [onRequest5]
      },
      {
        routePath: "/api/portal/auth/:action",
        mountPath: "/api/portal/auth",
        method: "",
        middlewares: [],
        modules: [onRequest6]
      },
      {
        routePath: "/api/portal/plex/:action",
        mountPath: "/api/portal/plex",
        method: "",
        middlewares: [],
        modules: [onRequest7]
      },
      {
        routePath: "/api/plex/anime-movies",
        mountPath: "/api/plex",
        method: "GET",
        middlewares: [],
        modules: [onRequestGet]
      },
      {
        routePath: "/api/plex/anime-shows",
        mountPath: "/api/plex",
        method: "GET",
        middlewares: [],
        modules: [onRequestGet2]
      },
      {
        routePath: "/api/plex/collections",
        mountPath: "/api/plex",
        method: "GET",
        middlewares: [],
        modules: [onRequestGet3]
      },
      {
        routePath: "/api/plex/counts",
        mountPath: "/api/plex",
        method: "GET",
        middlewares: [],
        modules: [onRequestGet4]
      },
      {
        routePath: "/api/plex/featured-collection",
        mountPath: "/api/plex",
        method: "GET",
        middlewares: [],
        modules: [onRequestGet5]
      },
      {
        routePath: "/api/plex/image",
        mountPath: "/api/plex",
        method: "GET",
        middlewares: [],
        modules: [onRequestGet6]
      },
      {
        routePath: "/api/plex/movies",
        mountPath: "/api/plex",
        method: "GET",
        middlewares: [],
        modules: [onRequestGet7]
      },
      {
        routePath: "/api/plex/sections",
        mountPath: "/api/plex",
        method: "GET",
        middlewares: [],
        modules: [onRequestGet8]
      },
      {
        routePath: "/api/plex/shows",
        mountPath: "/api/plex",
        method: "GET",
        middlewares: [],
        modules: [onRequestGet9]
      },
      {
        routePath: "/api/plex/status",
        mountPath: "/api/plex",
        method: "GET",
        middlewares: [],
        modules: [onRequestGet10]
      },
      {
        routePath: "/api/plex/top-rated",
        mountPath: "/api/plex",
        method: "GET",
        middlewares: [],
        modules: [onRequestGet11]
      },
      {
        routePath: "/api/portal/content",
        mountPath: "/api/portal",
        method: "GET",
        middlewares: [],
        modules: [onRequestGet12]
      },
      {
        routePath: "/api/newsletter/unsubscribe",
        mountPath: "/api/newsletter",
        method: "",
        middlewares: [],
        modules: [onRequest8]
      },
      {
        routePath: "/api/portal/activity",
        mountPath: "/api/portal",
        method: "",
        middlewares: [],
        modules: [onRequest9]
      },
      {
        routePath: "/api/portal/avatar",
        mountPath: "/api/portal",
        method: "",
        middlewares: [],
        modules: [onRequest10]
      },
      {
        routePath: "/api/portal/billing",
        mountPath: "/api/portal",
        method: "",
        middlewares: [],
        modules: [onRequest11]
      },
      {
        routePath: "/api/portal/referrals",
        mountPath: "/api/portal",
        method: "",
        middlewares: [],
        modules: [onRequest12]
      },
      {
        routePath: "/api/portal/requests",
        mountPath: "/api/portal",
        method: "",
        middlewares: [],
        modules: [onRequest13]
      },
      {
        routePath: "/api/newsletter/:action",
        mountPath: "/api/newsletter",
        method: "",
        middlewares: [],
        modules: [onRequest14]
      },
      {
        routePath: "/join/:code",
        mountPath: "/join",
        method: "",
        middlewares: [],
        modules: [onRequest15]
      }
    ];
  }
});

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/wrangler/templates/pages-template-worker.ts
init_functionsRoutes_0_30291958084031445();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/path-to-regexp/dist.es2015/index.js
init_functionsRoutes_0_30291958084031445();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();
function lexer(str) {
  var tokens = [];
  var i = 0;
  while (i < str.length) {
    var char = str[i];
    if (char === "*" || char === "+" || char === "?") {
      tokens.push({ type: "MODIFIER", index: i, value: str[i++] });
      continue;
    }
    if (char === "\\") {
      tokens.push({ type: "ESCAPED_CHAR", index: i++, value: str[i++] });
      continue;
    }
    if (char === "{") {
      tokens.push({ type: "OPEN", index: i, value: str[i++] });
      continue;
    }
    if (char === "}") {
      tokens.push({ type: "CLOSE", index: i, value: str[i++] });
      continue;
    }
    if (char === ":") {
      var name = "";
      var j = i + 1;
      while (j < str.length) {
        var code = str.charCodeAt(j);
        if (
          // `0-9`
          code >= 48 && code <= 57 || // `A-Z`
          code >= 65 && code <= 90 || // `a-z`
          code >= 97 && code <= 122 || // `_`
          code === 95
        ) {
          name += str[j++];
          continue;
        }
        break;
      }
      if (!name)
        throw new TypeError("Missing parameter name at ".concat(i));
      tokens.push({ type: "NAME", index: i, value: name });
      i = j;
      continue;
    }
    if (char === "(") {
      var count4 = 1;
      var pattern = "";
      var j = i + 1;
      if (str[j] === "?") {
        throw new TypeError('Pattern cannot start with "?" at '.concat(j));
      }
      while (j < str.length) {
        if (str[j] === "\\") {
          pattern += str[j++] + str[j++];
          continue;
        }
        if (str[j] === ")") {
          count4--;
          if (count4 === 0) {
            j++;
            break;
          }
        } else if (str[j] === "(") {
          count4++;
          if (str[j + 1] !== "?") {
            throw new TypeError("Capturing groups are not allowed at ".concat(j));
          }
        }
        pattern += str[j++];
      }
      if (count4)
        throw new TypeError("Unbalanced pattern at ".concat(i));
      if (!pattern)
        throw new TypeError("Missing pattern at ".concat(i));
      tokens.push({ type: "PATTERN", index: i, value: pattern });
      i = j;
      continue;
    }
    tokens.push({ type: "CHAR", index: i, value: str[i++] });
  }
  tokens.push({ type: "END", index: i, value: "" });
  return tokens;
}
__name(lexer, "lexer");
function parse(str, options) {
  if (options === void 0) {
    options = {};
  }
  var tokens = lexer(str);
  var _a = options.prefixes, prefixes = _a === void 0 ? "./" : _a, _b = options.delimiter, delimiter = _b === void 0 ? "/#?" : _b;
  var result = [];
  var key = 0;
  var i = 0;
  var path = "";
  var tryConsume = /* @__PURE__ */ __name(function(type) {
    if (i < tokens.length && tokens[i].type === type)
      return tokens[i++].value;
  }, "tryConsume");
  var mustConsume = /* @__PURE__ */ __name(function(type) {
    var value2 = tryConsume(type);
    if (value2 !== void 0)
      return value2;
    var _a2 = tokens[i], nextType = _a2.type, index = _a2.index;
    throw new TypeError("Unexpected ".concat(nextType, " at ").concat(index, ", expected ").concat(type));
  }, "mustConsume");
  var consumeText = /* @__PURE__ */ __name(function() {
    var result2 = "";
    var value2;
    while (value2 = tryConsume("CHAR") || tryConsume("ESCAPED_CHAR")) {
      result2 += value2;
    }
    return result2;
  }, "consumeText");
  var isSafe = /* @__PURE__ */ __name(function(value2) {
    for (var _i = 0, delimiter_1 = delimiter; _i < delimiter_1.length; _i++) {
      var char2 = delimiter_1[_i];
      if (value2.indexOf(char2) > -1)
        return true;
    }
    return false;
  }, "isSafe");
  var safePattern = /* @__PURE__ */ __name(function(prefix2) {
    var prev = result[result.length - 1];
    var prevText = prefix2 || (prev && typeof prev === "string" ? prev : "");
    if (prev && !prevText) {
      throw new TypeError('Must have text between two parameters, missing text after "'.concat(prev.name, '"'));
    }
    if (!prevText || isSafe(prevText))
      return "[^".concat(escapeString(delimiter), "]+?");
    return "(?:(?!".concat(escapeString(prevText), ")[^").concat(escapeString(delimiter), "])+?");
  }, "safePattern");
  while (i < tokens.length) {
    var char = tryConsume("CHAR");
    var name = tryConsume("NAME");
    var pattern = tryConsume("PATTERN");
    if (name || pattern) {
      var prefix = char || "";
      if (prefixes.indexOf(prefix) === -1) {
        path += prefix;
        prefix = "";
      }
      if (path) {
        result.push(path);
        path = "";
      }
      result.push({
        name: name || key++,
        prefix,
        suffix: "",
        pattern: pattern || safePattern(prefix),
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    var value = char || tryConsume("ESCAPED_CHAR");
    if (value) {
      path += value;
      continue;
    }
    if (path) {
      result.push(path);
      path = "";
    }
    var open = tryConsume("OPEN");
    if (open) {
      var prefix = consumeText();
      var name_1 = tryConsume("NAME") || "";
      var pattern_1 = tryConsume("PATTERN") || "";
      var suffix = consumeText();
      mustConsume("CLOSE");
      result.push({
        name: name_1 || (pattern_1 ? key++ : ""),
        pattern: name_1 && !pattern_1 ? safePattern(prefix) : pattern_1,
        prefix,
        suffix,
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    mustConsume("END");
  }
  return result;
}
__name(parse, "parse");
function match(str, options) {
  var keys = [];
  var re = pathToRegexp(str, keys, options);
  return regexpToFunction(re, keys, options);
}
__name(match, "match");
function regexpToFunction(re, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.decode, decode = _a === void 0 ? function(x) {
    return x;
  } : _a;
  return function(pathname) {
    var m = re.exec(pathname);
    if (!m)
      return false;
    var path = m[0], index = m.index;
    var params = /* @__PURE__ */ Object.create(null);
    var _loop_1 = /* @__PURE__ */ __name(function(i2) {
      if (m[i2] === void 0)
        return "continue";
      var key = keys[i2 - 1];
      if (key.modifier === "*" || key.modifier === "+") {
        params[key.name] = m[i2].split(key.prefix + key.suffix).map(function(value) {
          return decode(value, key);
        });
      } else {
        params[key.name] = decode(m[i2], key);
      }
    }, "_loop_1");
    for (var i = 1; i < m.length; i++) {
      _loop_1(i);
    }
    return { path, index, params };
  };
}
__name(regexpToFunction, "regexpToFunction");
function escapeString(str) {
  return str.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
}
__name(escapeString, "escapeString");
function flags(options) {
  return options && options.sensitive ? "" : "i";
}
__name(flags, "flags");
function regexpToRegexp(path, keys) {
  if (!keys)
    return path;
  var groupsRegex = /\((?:\?<(.*?)>)?(?!\?)/g;
  var index = 0;
  var execResult = groupsRegex.exec(path.source);
  while (execResult) {
    keys.push({
      // Use parenthesized substring match if available, index otherwise
      name: execResult[1] || index++,
      prefix: "",
      suffix: "",
      modifier: "",
      pattern: ""
    });
    execResult = groupsRegex.exec(path.source);
  }
  return path;
}
__name(regexpToRegexp, "regexpToRegexp");
function arrayToRegexp(paths, keys, options) {
  var parts = paths.map(function(path) {
    return pathToRegexp(path, keys, options).source;
  });
  return new RegExp("(?:".concat(parts.join("|"), ")"), flags(options));
}
__name(arrayToRegexp, "arrayToRegexp");
function stringToRegexp(path, keys, options) {
  return tokensToRegexp(parse(path, options), keys, options);
}
__name(stringToRegexp, "stringToRegexp");
function tokensToRegexp(tokens, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.strict, strict = _a === void 0 ? false : _a, _b = options.start, start2 = _b === void 0 ? true : _b, _c = options.end, end = _c === void 0 ? true : _c, _d = options.encode, encode = _d === void 0 ? function(x) {
    return x;
  } : _d, _e = options.delimiter, delimiter = _e === void 0 ? "/#?" : _e, _f = options.endsWith, endsWith = _f === void 0 ? "" : _f;
  var endsWithRe = "[".concat(escapeString(endsWith), "]|$");
  var delimiterRe = "[".concat(escapeString(delimiter), "]");
  var route = start2 ? "^" : "";
  for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
    var token = tokens_1[_i];
    if (typeof token === "string") {
      route += escapeString(encode(token));
    } else {
      var prefix = escapeString(encode(token.prefix));
      var suffix = escapeString(encode(token.suffix));
      if (token.pattern) {
        if (keys)
          keys.push(token);
        if (prefix || suffix) {
          if (token.modifier === "+" || token.modifier === "*") {
            var mod = token.modifier === "*" ? "?" : "";
            route += "(?:".concat(prefix, "((?:").concat(token.pattern, ")(?:").concat(suffix).concat(prefix, "(?:").concat(token.pattern, "))*)").concat(suffix, ")").concat(mod);
          } else {
            route += "(?:".concat(prefix, "(").concat(token.pattern, ")").concat(suffix, ")").concat(token.modifier);
          }
        } else {
          if (token.modifier === "+" || token.modifier === "*") {
            throw new TypeError('Can not repeat "'.concat(token.name, '" without a prefix and suffix'));
          }
          route += "(".concat(token.pattern, ")").concat(token.modifier);
        }
      } else {
        route += "(?:".concat(prefix).concat(suffix, ")").concat(token.modifier);
      }
    }
  }
  if (end) {
    if (!strict)
      route += "".concat(delimiterRe, "?");
    route += !options.endsWith ? "$" : "(?=".concat(endsWithRe, ")");
  } else {
    var endToken = tokens[tokens.length - 1];
    var isEndDelimited = typeof endToken === "string" ? delimiterRe.indexOf(endToken[endToken.length - 1]) > -1 : endToken === void 0;
    if (!strict) {
      route += "(?:".concat(delimiterRe, "(?=").concat(endsWithRe, "))?");
    }
    if (!isEndDelimited) {
      route += "(?=".concat(delimiterRe, "|").concat(endsWithRe, ")");
    }
  }
  return new RegExp(route, flags(options));
}
__name(tokensToRegexp, "tokensToRegexp");
function pathToRegexp(path, keys, options) {
  if (path instanceof RegExp)
    return regexpToRegexp(path, keys);
  if (Array.isArray(path))
    return arrayToRegexp(path, keys, options);
  return stringToRegexp(path, keys, options);
}
__name(pathToRegexp, "pathToRegexp");

// ../../../workspace/scratch/6987f09b53cd/pricing-repo/node_modules/wrangler/templates/pages-template-worker.ts
var escapeRegex = /[.+?^${}()|[\]\\]/g;
function* executeRequest(request) {
  const requestPath = new URL(request.url).pathname;
  for (const route of [...routes].reverse()) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult) {
      for (const handler of route.middlewares.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: mountMatchResult.path
        };
      }
    }
  }
  for (const route of routes) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: true
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult && route.modules.length) {
      for (const handler of route.modules.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: matchResult.path
        };
      }
      break;
    }
  }
}
__name(executeRequest, "executeRequest");
var pages_template_worker_default = {
  async fetch(originalRequest, env2, workerContext) {
    let request = originalRequest;
    const handlerIterator = executeRequest(request);
    let data = {};
    let isFailOpen = false;
    const next = /* @__PURE__ */ __name(async (input, init) => {
      if (input !== void 0) {
        let url = input;
        if (typeof input === "string") {
          url = new URL(input, request.url).toString();
        }
        request = new Request(url, init);
      }
      const result = handlerIterator.next();
      if (result.done === false) {
        const { handler, params, path } = result.value;
        const context2 = {
          request: new Request(request.clone()),
          functionPath: path,
          next,
          params,
          get data() {
            return data;
          },
          set data(value) {
            if (typeof value !== "object" || value === null) {
              throw new Error("context.data must be an object");
            }
            data = value;
          },
          env: env2,
          waitUntil: workerContext.waitUntil.bind(workerContext),
          passThroughOnException: /* @__PURE__ */ __name(() => {
            isFailOpen = true;
          }, "passThroughOnException")
        };
        const response = await handler(context2);
        if (!(response instanceof Response)) {
          throw new Error("Your Pages function should return a Response");
        }
        return cloneResponse(response);
      } else if ("ASSETS") {
        const response = await env2["ASSETS"].fetch(request);
        return cloneResponse(response);
      } else {
        const response = await fetch(request);
        return cloneResponse(response);
      }
    }, "next");
    try {
      return await next();
    } catch (error3) {
      if (isFailOpen) {
        const response = await env2["ASSETS"].fetch(request);
        return cloneResponse(response);
      }
      throw error3;
    }
  }
};
var cloneResponse = /* @__PURE__ */ __name((response) => (
  // https://fetch.spec.whatwg.org/#null-body-status
  new Response(
    [101, 204, 205, 304].includes(response.status) ? null : response.body,
    response
  )
), "cloneResponse");
export {
  pages_template_worker_default as default
};
