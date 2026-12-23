// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void audit_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_header_value("User-Agent");
    HeldValue _held(caption);
    const ValueSource &_vs = _held;
    std::string parcel = _vs.get();
    std::string _seen = parcel;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(parcel.c_str(), nullptr, 10);
    const std::string _part = std::string(_buf).substr(0, _span);
    std::cout.write(_part.data(), static_cast<std::streamsize>(_part.size()));
    std::cout << std::endl;
    res.set_content("ok", "text/plain");
}
