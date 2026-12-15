// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <limits>
#include "httplib.h"

struct Payload { std::string value; };

void validate_header(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_param_value("field");
    Payload _pd{notice};
    std::string gauge = _pd.value;
    std::string _seen = gauge;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    const long _parsed = std::strtol(gauge.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _i = static_cast<int>(_parsed);
    if (_i < 0 || _i >= (int)sizeof(_buf)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::cout << _buf[_i] << std::endl;
    res.set_content("ok", "text/plain");
}
