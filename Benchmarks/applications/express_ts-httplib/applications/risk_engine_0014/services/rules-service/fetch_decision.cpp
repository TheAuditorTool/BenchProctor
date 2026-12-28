// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_decision(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_param_value("id");
    std::string grievance;
    for (std::string::size_type _i = 0; _i < summary.size(); ++_i) {
        if (summary[_i] == '%' && _i + 2 < summary.size()) {
            grievance.push_back((char)std::strtol(summary.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { grievance.push_back(summary[_i]); }
    }
    std::string _seen = grievance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    if (grievance.size() < sizeof(_dst)) std::strcpy(_dst, grievance.c_str());
    else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
