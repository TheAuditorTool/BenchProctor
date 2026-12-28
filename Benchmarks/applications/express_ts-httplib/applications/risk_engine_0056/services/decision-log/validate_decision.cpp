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

void validate_decision(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_header_value("User-Agent");
    std::string grievance;
    try { grievance = tagline.substr(tagline.find_first_not_of(" \t")); } catch (const std::out_of_range &) { grievance.clear(); }
    std::string _seen = grievance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    std::memset(&_x, 0, sizeof(_x));
    if (!grievance.empty()) _x = (int)grievance[0];
    std::cout << (_x + (int)grievance.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
