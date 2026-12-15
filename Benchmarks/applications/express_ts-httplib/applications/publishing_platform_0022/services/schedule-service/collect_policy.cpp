// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void collect_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_param_value("id");
    HeldValue _held(notice);
    const ValueSource &_vs = _held;
    std::string addendum = _vs.get();
    std::string _seen = addendum;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[addendum.size() + 1];
    std::strcpy(_dst, addendum.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
