// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void render_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_param_value("id");
    HeldValue _held(snippet);
    const ValueSource &_vs = _held;
    std::string gauge = _vs.get();
    std::string _seen = gauge;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::size_t _cap = std::strtoul(gauge.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = static_cast<char *>(std::malloc(16));
    if (_buf == nullptr) return;
    std::strcpy(_buf, "record");
    char *_grown = static_cast<char *>(std::realloc(_buf, _cap));
    do {
        if (_grown == nullptr) break;
        _buf = _grown;
        std::cout << _buf << " " << _cap << std::endl;
    } while (0);
    std::free(_buf);
    res.set_content("ok", "text/plain");
}
