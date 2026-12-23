// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void render_index(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_header_value("User-Agent");
    std::string headline;
    headline.reserve(caption.size());
    for (char _c : caption) { if (_c == '\0') break; headline.push_back(_c); }
    std::string _seen = headline;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    if (!headline.empty()) _x = (int)headline[0];
    std::cout << (_x + (int)headline.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
