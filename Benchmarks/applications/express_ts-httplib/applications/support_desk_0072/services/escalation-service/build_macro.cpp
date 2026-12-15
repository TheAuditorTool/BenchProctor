// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <stdexcept>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_macro(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("X-Custom-Header");
    std::string grievance;
    try { grievance = subtitle.substr(subtitle.find_first_not_of(" \t")); } catch (const std::out_of_range &) { grievance.clear(); }
    std::string _seen = grievance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    if (grievance.size() < sizeof(_dst)) std::strcpy(_dst, grievance.c_str());
    else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
