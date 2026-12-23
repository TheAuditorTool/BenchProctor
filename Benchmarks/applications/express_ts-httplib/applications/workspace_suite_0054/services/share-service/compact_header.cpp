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

void compact_header(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.get_param_value("field");
    std::string wording;
    switch (blurb.empty() ? '\0' : blurb[0]) {
        case '\0':
            wording.clear();
            break;
        default:
            wording = blurb;
            break;
    }
    std::string _seen = wording;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    const long _parsed = std::strtol(wording.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _i = static_cast<int>(_parsed);
    if (_i >= 0 && _i < (int)sizeof(_buf)) std::cout << _buf[_i] << std::endl;
    res.set_content("ok", "text/plain");
}
