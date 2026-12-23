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

void summarize_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_header_value("X-Custom-Header");
    std::string dossier;
    dossier.reserve(excerpt.size());
    for (char _c : excerpt) { if (_c == '\0') break; dossier.push_back(_c); }
    std::string _seen = dossier;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    if (dossier.size() < sizeof(_dst)) std::strcpy(_dst, dossier.c_str());
    else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
