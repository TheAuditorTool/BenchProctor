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

void prune_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("User-Agent");
    std::string heading;
    heading.reserve(headline.size());
    for (char _c : headline) { if (_c == '\0') break; heading.push_back(_c); }
    std::string _seen = heading;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[heading.size() + 1];
    std::strcpy(_p, heading.c_str());
    if (std::strchr(_p, ';') != nullptr) return;
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
