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

void render_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_header_value("User-Agent");
    std::string restock = !notice.empty() ? notice : std::string();
    std::string _seen = restock;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32] = "greeting: ";
    std::strncat(_dst, restock.c_str(), sizeof(_dst) - std::strlen(_dst) - 1);
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
