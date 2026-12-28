// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void compact_record(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("User-Agent");
    HeldValue _held(preface);
    const ValueSource &_vs = _held;
    std::string handshake = _vs.get();
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    std::memset(&_x, 0, sizeof(_x));
    if (!handshake.empty()) _x = (int)handshake[0];
    std::cout << (_x + (int)handshake.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
