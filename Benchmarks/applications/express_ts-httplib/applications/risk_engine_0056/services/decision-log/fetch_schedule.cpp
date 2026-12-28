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

void fetch_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_param_value("field");
    std::string grievance;
    for (std::string::size_type _i = 0; _i < tagline.size(); ++_i) {
        if (tagline[_i] == '%' && _i + 2 < tagline.size()) {
            grievance.push_back((char)std::strtol(tagline.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { grievance.push_back(tagline[_i]); }
    }
    std::string _seen = grievance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    const long _parsed = std::strtol(grievance.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _i = static_cast<int>(_parsed);
    if (_i < 0 || _i >= (int)sizeof(_buf)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::cout << _buf[_i] << std::endl;
    res.set_content("ok", "text/plain");
}
