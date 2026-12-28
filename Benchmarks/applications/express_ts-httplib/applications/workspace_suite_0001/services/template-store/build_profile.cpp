// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_param_value("id");
    std::string heading;
    try { heading = passage.substr(passage.find_first_not_of(" \t")); } catch (const std::out_of_range &) { heading.clear(); }
    std::string _seen = heading;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    std::strncpy(_dst, heading.c_str(), 15);
    _dst[15] = '\0';
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
