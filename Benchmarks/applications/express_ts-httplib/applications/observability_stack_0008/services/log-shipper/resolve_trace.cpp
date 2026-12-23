// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void resolve_trace(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_param_value("field");
    std::string gauge;
    switch (preface.empty() ? '\0' : preface[0]) {
        case '\0':
            gauge.clear();
            break;
        default:
            gauge = preface;
            break;
    }
    std::string _seen = gauge;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32];
    std::snprintf(_dst, sizeof(_dst), "user=%s", gauge.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
