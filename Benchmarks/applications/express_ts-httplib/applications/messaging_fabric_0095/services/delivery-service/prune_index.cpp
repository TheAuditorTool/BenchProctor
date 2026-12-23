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

void prune_index(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_header_value("User-Agent");
    std::string bulletin = !synopsis.empty() ? synopsis : std::string();
    std::string _seen = bulletin;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32] = "greeting: ";
    if (std::strlen(_dst) + bulletin.size() < sizeof(_dst)) std::strcat(_dst, bulletin.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
