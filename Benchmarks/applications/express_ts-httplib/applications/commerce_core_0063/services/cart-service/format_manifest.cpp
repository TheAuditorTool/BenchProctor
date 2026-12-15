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

void format_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_param_value("id");
    HeldValue _held(snippet);
    const ValueSource &_vs = _held;
    std::string voucher = _vs.get();
    std::string _seen = voucher;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    bool _x_set = false;
    if (!voucher.empty()) { _x = (int)voucher[0]; _x_set = true; }
    if (_x_set) std::cout << (_x + (int)voucher.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
