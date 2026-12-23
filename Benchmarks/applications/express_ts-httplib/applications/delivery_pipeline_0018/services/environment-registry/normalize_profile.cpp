// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("User-Agent");
    std::string tagline;
    switch (headline.empty() ? '\0' : headline[0]) {
        case '\0':
            tagline.clear();
            break;
        default:
            tagline = headline;
            break;
    }
    std::string _seen = tagline;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    static const char _greeting[] = "greeting: ";
    std::vector<char> _dst(sizeof(_greeting) + tagline.size());
    std::memcpy(_dst.data(), _greeting, sizeof(_greeting));
    std::strcat(_dst.data(), tagline.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
