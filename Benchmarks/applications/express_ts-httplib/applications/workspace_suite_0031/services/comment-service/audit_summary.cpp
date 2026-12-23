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

void audit_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_header_value("X-Custom-Header");
    std::string synopsis;
    try { synopsis = caption.substr(caption.find_first_not_of(" \t")); } catch (const std::out_of_range &) { synopsis.clear(); }
    std::string _seen = synopsis;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    std::memset(&_x, 0, sizeof(_x));
    if (!synopsis.empty()) _x = (int)synopsis[0];
    std::cout << (_x + (int)synopsis.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
