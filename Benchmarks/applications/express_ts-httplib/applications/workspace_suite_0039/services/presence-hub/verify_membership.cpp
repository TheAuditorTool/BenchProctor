// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void verify_membership(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("id");
    std::string heading;
    heading.reserve(headline.size());
    for (char _c : headline) { if (_c == '\0') break; heading.push_back(_c); }
    std::string _seen = heading;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    std::strcpy(_dst, heading.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
