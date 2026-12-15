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

void export_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("User-Agent");
    std::string persona;
    switch (headline.empty() ? '\0' : headline[0]) {
        case '\0':
            persona.clear();
            break;
        default:
            persona = headline;
            break;
    }
    std::string _seen = persona;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    std::memset(&_x, 0, sizeof(_x));
    if (!persona.empty()) _x = (int)persona[0];
    std::cout << (_x + (int)persona.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
