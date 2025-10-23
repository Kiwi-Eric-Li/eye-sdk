var monitor = (function (exports) {
    'use strict';

    var config = {
      url: '',
      // 上报后端接口地址
      projectName: 'eye-sdk',
      isImageUpload: false,
      batchSize: 5
    };
    function setConfig(options) {
      for (var key in config) {
        if (options[key]) {
          config[key] = options[key];
        }
      }
    }

    function _arrayLikeToArray(r, a) {
      (null == a || a > r.length) && (a = r.length);
      for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
      return n;
    }
    function _createForOfIteratorHelper(r, e) {
      var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
      if (!t) {
        if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e) {
          t && (r = t);
          var n = 0,
            F = function () {};
          return {
            s: F,
            n: function () {
              return n >= r.length ? {
                done: true
              } : {
                done: false,
                value: r[n++]
              };
            },
            e: function (r) {
              throw r;
            },
            f: F
          };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      var o,
        a = true,
        u = false;
      return {
        s: function () {
          t = t.call(r);
        },
        n: function () {
          var r = t.next();
          return a = r.done, r;
        },
        e: function (r) {
          u = true, o = r;
        },
        f: function () {
          try {
            a || null == t.return || t.return();
          } finally {
            if (u) throw o;
          }
        }
      };
    }
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
        value: t,
        enumerable: true,
        configurable: true,
        writable: true
      }) : e[r] = t, e;
    }
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function (r) {
          return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    function _objectSpread2(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function (r) {
          _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
          Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
      }
      return e;
    }
    function _toPrimitive(t, r) {
      if ("object" != typeof t || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r);
        if ("object" != typeof i) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == typeof i ? i : i + "";
    }
    function _typeof(o) {
      "@babel/helpers - typeof";

      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
        return typeof o;
      } : function (o) {
        return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
      }, _typeof(o);
    }
    function _unsupportedIterableToArray(r, a) {
      if (r) {
        if ("string" == typeof r) return _arrayLikeToArray(r, a);
        var t = {}.toString.call(r).slice(8, -1);
        return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
      }
    }

    function deepCopy(target) {
      if (_typeof(target) === 'object') {
        var result = Array.isArray(target) ? [] : {};
        for (var key in target) {
          if (_typeof(target[key]) === 'object') {
            result[key] = deepCopy(target[key]);
          } else {
            result[key] = target[key];
          }
        }
        return result;
      }
      return target;
    }
    function generateUniqueId() {
      return "id-".concat(Date.now(), "-").concat(Math.random().toString(36).substring(2, 9));
    }

    var cache = [];
    function getCache() {
      return deepCopy(cache);
    }
    function addCache(data) {
      cache.push(data);
    }
    function clearCache() {
      cache.length = 0;
    }

    var originalOpen$1 = XMLHttpRequest.prototype.open;
    var originalSend$1 = XMLHttpRequest.prototype.send;
    function imgRequest(data) {
      var img = new Image();
      img.src = "".concat(config.url, "?data=").concat(encodeURIComponent(JSON.stringify(data)));
    }
    function beaconRequest(data) {
      /**
       * window.requestIdleCallback() 是浏览器提供的一个 任务调度 API，
       * 用于在 浏览器空闲（idle）时执行低优先级任务。
       * 它的主要作用是让开发者在不影响页面渲染和用户交互的前提下，
       * 高效地利用空闲时间 来执行后台逻辑，比如预加载、日志上报、缓存清理等。
       */
      if (window.requestIdleCallback) {
        window.requestIdleCallback(function () {
          window.navigator.sendBeacon(config.url, data);
        }, {
          timeout: 3000
        });
      } else {
        setTimeout(function () {
          window.navigator.sendBeacon(config.url, data);
        });
      }
    }

    // 普通 ajax 发送请求数据
    function xhrRequest(data) {
      if (window.requestIdleCallback) {
        window.requestIdleCallback(function () {
          var xhr = new XMLHttpRequest();
          originalOpen$1.call(xhr, 'post', config.url);
          originalSend$1.call(xhr, JSON.stringify(data));
        }, {
          timeout: 3000
        });
      } else {
        setTimeout(function () {
          var xhr = new XMLHttpRequest();
          originalOpen$1.call(xhr, 'post', config.url);
          originalSend$1.call(xhr, JSON.stringify(data));
        });
      }
    }
    function report(data) {
      if (!config.url) {
        console.error('请设置上传 url 地址');
      }
      var reportData = JSON.stringify({
        id: generateUniqueId(),
        data: data
      });

      // 上报数据，使用图片的方式
      if (config.isImageUpload) {
        imgRequest(reportData);
      } else {
        // 优先使用 sendBeacon
        if (window.navigator.sendBeacon) {
          beaconRequest(reportData);
        } else {
          xhrRequest(reportData);
        }
      }
    }

    // 批量上报
    function lazyReportBatch(data) {
      addCache(data);
      var dataCache = getCache();
      console.error('dataCache', dataCache);
      if (dataCache.length && dataCache.length > config.batchSize) {
        report(dataCache);
        clearCache();
      }
    }

    var originalFetch = window.fetch;
    function overwriteFetch() {
      window.fetch = function newFetch(url, config) {
        var startTime = Date.now();
        var reportData = {
          type: 'performance',
          subType: 'fetch',
          url: url,
          startTime: startTime,
          method: config.method
        };
        return originalFetch(url, config).then(function (res) {
          var endTime = Date.now();
          reportData.endTime = endTime;
          reportData.duration = endTime - startTime;
          var data = res.clone();
          reportData.status = data.status;
          reportData.success = data.ok;
          // 发送数据
          lazyReportBatch(reportData);
          return res;
        }).catch(function (err) {
          var endTime = Date.now();
          reportData.endTime = endTime;
          reportData.duration = endTime - startTime;
          reportData.status = 0;
          reportData.success = false;
          // 发送数据
          lazyReportBatch(reportData);
        });
      };
    }
    function fetch() {
      overwriteFetch();
    }

    function observerEntries() {
      // 页面加载完毕，调用 observerEvent
      if (document.readyState === 'complete') {
        observerEvent();
      } else {
        var _onLoad = function onLoad() {
          observerEvent();
          window.removeEventListener('load', _onLoad, true);
        };
        window.addEventListener('load', _onLoad, true);
      }
    }
    function observerEvent() {
      var entryHandler = function entryHandler(list) {
        var data = list.getEntries();
        var _iterator = _createForOfIteratorHelper(data),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var entry = _step.value;
            if (observer) {
              observer.disconnect();
            }
            var reportData = {
              name: entry.name,
              // 资源名字
              type: 'performance',
              // 类型
              subType: entry.entryType,
              // 类型
              sourceType: entry.initiatorType,
              // 资源类型
              duration: entry.duration,
              // 加载时间
              dns: entry.domainLookupEnd - entry.domainLookupStart,
              // dns解析时间
              tcp: entry.connectEnd - entry.connectStart,
              // tcp连接时间
              redirect: entry.redirectEnd - entry.redirectStart,
              // 重定向时间
              ttfb: entry.responseStart,
              // 首字节时间
              protocol: entry.nextHopProtocol,
              // 请求协议
              responseBodySize: entry.encodedBodySize,
              // 响应内容大小
              transferSize: entry.transferSize,
              // 请求内容大小
              resourceSize: entry.decodedBodySize,
              // 资源解压后的大小
              startTime: performance.now()
            };

            // 发送数据 todo
            lazyReportBatch(reportData);
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
      };
      var observer = new PerformanceObserver(entryHandler);
      observer.observe({
        type: ['resource'],
        buffered: true
      });
    }

    function observerLCP() {
      var entryHandler = function entryHandler(list) {
        if (observer) {
          observer.disconnect();
        }
        var _iterator = _createForOfIteratorHelper(list.getEntries()),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var entry = _step.value;
            var json = entry.toJSON();
            var reportData = _objectSpread2(_objectSpread2({}, json), {}, {
              type: 'performance',
              subType: entry.name,
              pageUrl: window.location.href
            });
            // 发送数据
            lazyReportBatch(reportData);
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
      };

      // 统计和计算LCP的时间
      var observer = new PerformanceObserver(entryHandler);
      // buffered: true   确保观察到所有paint事件
      observer.observe({
        type: 'largest-contentful-paint',
        buffered: true
      });
    }

    function observerFCP() {
      var entryHandler = function entryHandler(list) {
        var _iterator = _createForOfIteratorHelper(list.getEntries()),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var entry = _step.value;
            if (entry.name === 'first-contentful-paint') {
              observer.disconnect();
              var json = entry.toJSON();
              var reportData = _objectSpread2(_objectSpread2({}, json), {}, {
                type: 'performance',
                subType: entry.name,
                pageUrl: window.location.href
              });

              // 发送数据
              lazyReportBatch(reportData);
            }
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
      };

      // 统计和计算FCP的时间
      var observer = new PerformanceObserver(entryHandler);
      // buffered: true  确保观察到所有paint事件
      observer.observe({
        type: 'paint',
        buffered: true
      });
    }

    /**
     * 页面 load 统计时间
     */
    function observerLoad() {
      window.addEventListener('pageShow', function (event) {
        requestAnimationFrame(function () {
          ['load'].forEach(function (type) {
            var reportData = {
              type: 'performance',
              subType: type,
              pageUrl: window.location.href,
              startTime: performance.now() - event.timeStamp
            };
            // 发送数据
            lazyReportBatch(reportData);
          });
        });
      });
    }

    function observerPaint() {
      var entryHandler = function entryHandler(list) {
        var _iterator = _createForOfIteratorHelper(list.getEntries()),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var entry = _step.value;
            if (entry.name === 'first-paint') {
              observer.disconnect();
              var json = entry.toJSON();
              var reportData = _objectSpread2(_objectSpread2({}, json), {}, {
                type: 'performance',
                subType: entry.name,
                pageUrl: window.location.href
              });

              // 发送数据
              lazyReportBatch(reportData);
            }
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
      };

      // 统计和计算FP的时间
      var observer = new PerformanceObserver(entryHandler);
      // buffered: true   确保观察所有paint事件
      observer.observe({
        type: 'paint',
        buffered: true
      });
    }

    var originalProto = XMLHttpRequest.prototype;
    var originalSend = originalProto.send;
    var originalOpen = originalProto.open;
    function overwriteOpenAndSend() {
      originalProto.open = function newOpen() {
        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }
        this.url = args[1];
        this.method = args[0];
        originalOpen.apply(this, args);
      };
      originalProto.send = function newSend() {
        var _this = this;
        this.startTime = Date.now();
        var _onLoaded = function onLoaded() {
          _this.endTime = Date.now();
          _this.duration = _this.endTime - _this.startTime;
          var url = _this.url,
            method = _this.method,
            startTime = _this.startTime,
            endTime = _this.endTime,
            duration = _this.duration,
            status = _this.status;
          var reportData = {
            status: status,
            duration: duration,
            startTime: startTime,
            endTime: endTime,
            url: url,
            method: method.toUpperCase(),
            type: 'performance',
            success: status >= 200 && status < 300,
            subType: 'xhr'
          };
          // 发送数据
          lazyReportBatch(reportData);
          _this.removeEventListener('loaded', _onLoaded, true);
        };
        this.addEventListener('loaded', _onLoaded, true);
        for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
          args[_key2] = arguments[_key2];
        }
        originalSend.apply(this, args);
      };
    }
    function xhr() {
      overwriteOpenAndSend();
    }

    function performance$1() {
      fetch();
      observerEntries();
      observerLCP();
      observerFCP();
      observerLoad();
      observerPaint();
      xhr();
    }

    function error() {
      // 捕获资源加载失败的错误：css, js, img
      window.addEventListener("error", function (e) {
        var target = e.target;
        if (!target) {
          // 如果是js的错误，则直接return
          return;
        }
        if (target.src || target.href) {
          var url = target.src || target.href;
          var reportData = {
            type: 'error',
            subType: 'resource',
            url: url,
            html: target.outerHTML,
            pageUrl: window.location.href,
            paths: e.path
          };
          // 发送数据
          lazyReportBatch(reportData);
        }
      }, true);

      // 捕获js的错误
      window.onerror = function (msg, url, lineNo, columnNo, error) {
        var reportData = {
          type: 'error',
          subType: 'js',
          msg: msg,
          url: url,
          lineNo: lineNo,
          columnNo: columnNo,
          stack: error.stack,
          pageUrl: window.location.href,
          startTime: performance.now()
        };
        // 发送数据
        lazyReportBatch(reportData);
      };

      // 捕获 promise, async / await 错误
      window.addEventListener('unhandledrejection', function (e) {
        var _e$reason;
        var reportData = {
          type: 'error',
          subType: 'promise',
          reason: (_e$reason = e.reason) === null || _e$reason === void 0 ? void 0 : _e$reason.stack,
          pageUrl: window.location.href,
          startTime: performance.now()
        };
        // 发送数据
        lazyReportBatch(reportData);
      }, true);
    }

    function click() {
      ['mousedown', 'touchstart'].forEach(function (eventType) {
        window.addEventListener(eventType, function (e) {
          var target = e.target;
          if (target.tagName) {
            var reportData = {
              type: 'behavior',
              subType: 'click',
              target: target.tagName,
              startTime: e.timeStamp,
              innerHtml: target.innerHTML,
              outerHtml: target.outerHTML,
              width: target.offsetWidth,
              height: target.offsetHeight,
              eventType: eventType,
              path: e.path
            };
            lazyReportBatch(reportData);
          }
        });
      });
    }

    function pageChange() {
      var oldUrl = "";
      window.addEventListener('hashchange', function (event) {
        console.error('hashchange', event);
        var newUrl = event.newURL;
        var reportData = {
          from: oldUrl,
          to: newUrl,
          type: 'behavior',
          subType: 'hashchange',
          startTime: performance.now(),
          uuid: generateUniqueId()
        };
        lazyReportBatch(reportData);
        oldUrl = newUrl;
      }, true);
      var from = "";
      window.addEventListener('popstate', function (event) {
        console.error('popstate', event);
        var to = window.location.href;
        var reportData = {
          from: from,
          to: to,
          type: 'behavior',
          subType: 'popstate',
          startTime: performance.now(),
          uuid: generateUniqueId()
        };
        lazyReportBatch(reportData);
        from = to;
      }, true);
    }

    function pv() {
      var reportData = {
        type: 'behavior',
        subType: 'pv',
        startTime: performance.now(),
        pageUrl: window.location.href,
        referror: document.referrer,
        uuid: generateUniqueId()
      };
      lazyReportBatch(reportData);
    }

    function behavior() {
      click();
      pageChange();
      pv();
    }

    window.__webEyeSDK__ = {
      version: '0.0.1'
    };

    // 对 Vue 项目的错误捕获
    function install(Vue, options) {
      if (__webEyeSDK__.vue) return;
      __webEyeSDK__.vue = true;
      var handler = Vue.config.errorHandler;
      Vue.config.errorHandler = function (err, vm, info) {
        // 上报错误信息
        var reportData = {
          info: info,
          error: err === null || err === void 0 ? void 0 : err.stack,
          subType: "vue",
          type: 'error',
          startTime: window.performance.now(),
          pageUrl: window.location.href
        };
        lazyReportBatch(reportData);
        if (handler) {
          handler.call(this, err, vm, info);
        }
      };
    }

    // 对 React 项目的错误捕获
    function errorBoundary(err, info) {
      if (__webEyeSDK__.react) return;
      __webEyeSDK__.react = true;
      // 发送错误信息
      var reportData = {
        error: err === null || err === void 0 ? void 0 : err.stack,
        info: info,
        subType: 'react',
        type: 'error',
        startTime: window.performance.now(),
        pageUrl: window.location.href
      };
      lazyReportBatch(reportData);
    }
    function init(options) {
      setConfig(options);
      performance$1();
      error();
      behavior();
    }
    var webEyeSDK = {
      install: install,
      errorBoundary: errorBoundary,
      performance: performance$1,
      error: error,
      behavior: behavior,
      init: init
    };

    exports.default = webEyeSDK;
    exports.init = init;
    exports.install = install;

    Object.defineProperty(exports, '__esModule', { value: true });

    return exports;

})({});
//# sourceMappingURL=monitor.js.map
