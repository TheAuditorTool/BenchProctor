// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void audit_report(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_param_value("id");
    HeldValue _held(notice);
    const ValueSource &_vs = _held;
    std::string bulletin = _vs.get();
    std::string _seen = bulletin;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    size_t _n = bulletin.size();
    int _mode;
    bool _mode_set = false;
    if (_n > 64) { _mode = 2; _mode_set = true; }
    else if (_n > 0) { _mode = 1; _mode_set = true; }
    if (_mode_set) std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
