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

void render_report(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_param_value("id");
    HeldValue _held(synopsis);
    const ValueSource &_vs = _held;
    std::string handshake = _vs.get();
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[handshake.size() + 1];
    std::strcpy(_p, handshake.c_str());
    if (std::strchr(_p, ';') != nullptr) { delete[] _p; return; }
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
