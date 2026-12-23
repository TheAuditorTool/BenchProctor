// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <limits>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void summarize_report(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_param_value("id");
    HeldValue _held(preface);
    const ValueSource &_vs = _held;
    std::string rendition = _vs.get();
    std::string _seen = rendition;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    struct { int id; int flags; } _rec;
    bool _flags_set = false;
    const long _parsed = std::strtol(rendition.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    _rec.id = static_cast<int>(_parsed);
    if (!rendition.empty()) { _rec.flags = rendition.back() == '!' ? 1 : 0; _flags_set = true; }
    std::cout << _rec.id << " " << (_flags_set ? _rec.flags : 0) << std::endl;
    res.set_content("ok", "text/plain");
}
