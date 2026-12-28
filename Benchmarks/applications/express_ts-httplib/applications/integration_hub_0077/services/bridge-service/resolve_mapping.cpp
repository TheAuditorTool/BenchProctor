// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void resolve_mapping(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_header_value("X-Custom-Header");
    HeldValue _held(excerpt);
    const ValueSource &_vs = _held;
    std::string handshake = _vs.get();
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32];
    if (handshake.size() < sizeof(_dst) - 5) std::sprintf(_dst, "user=%s", handshake.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
