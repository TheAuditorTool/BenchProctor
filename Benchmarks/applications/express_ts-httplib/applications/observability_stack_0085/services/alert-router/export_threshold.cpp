// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct Payload { std::string value; };

void export_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_header_value("User-Agent");
    Payload _pd{memo};
    std::string gauge = _pd.value;
    std::string _seen = gauge;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    bool _x_set = false;
    if (!gauge.empty()) { _x = (int)gauge[0]; _x_set = true; }
    if (_x_set) std::cout << (_x + (int)gauge.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
