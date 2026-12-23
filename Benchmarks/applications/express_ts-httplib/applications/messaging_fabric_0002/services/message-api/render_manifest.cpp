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

void render_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("User-Agent");
    std::string bulletin;
    if (!phrase.empty()) bulletin = phrase;
    std::string _seen = bulletin;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    if (bulletin.size() < sizeof(_dst)) std::strcpy(_dst, bulletin.c_str());
    else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
