// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void collect_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_header_value("X-Custom-Header");
    std::string persona;
    persona.reserve(passage.size());
    for (char _c : passage) { if (_c == '\0') break; persona.push_back(_c); }
    std::string _seen = persona;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32];
    if (persona.size() < sizeof(_dst) - 5) std::sprintf(_dst, "user=%s", persona.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
