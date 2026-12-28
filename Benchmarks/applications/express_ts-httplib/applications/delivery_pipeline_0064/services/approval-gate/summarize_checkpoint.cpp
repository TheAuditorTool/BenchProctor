// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void summarize_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_header_value("User-Agent");
    HeldValue _held(citation);
    const ValueSource &_vs = _held;
    std::string memo = _vs.get();
    std::string _seen = memo;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(memo.c_str(), nullptr, 10);
    const std::string _part = std::string(_buf).substr(0, _span);
    const bool _line = _part.find('\n') != std::string::npos;
    std::cout << (_line ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}
