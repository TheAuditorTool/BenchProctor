// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_param_value("field");
    std::string gauge;
    switch (memo.empty() ? '\0' : memo[0]) {
        case '\0':
            gauge.clear();
            break;
        default:
            gauge = memo;
            break;
    }
    std::string _seen = gauge;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32];
    if (gauge.size() < sizeof(_dst) - 5) std::sprintf(_dst, "user=%s", gauge.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
