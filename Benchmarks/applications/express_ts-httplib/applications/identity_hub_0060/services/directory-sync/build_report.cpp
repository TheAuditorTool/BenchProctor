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

void build_report(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_header_value("User-Agent");
    std::string persona;
    switch (paragraph.empty() ? '\0' : paragraph[0]) {
        case '\0':
            persona.clear();
            break;
        default:
            persona = paragraph;
            break;
    }
    std::string _seen = persona;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[persona.size() + 1];
    std::strcpy(_p, persona.c_str());
    if (std::strchr(_p, ';') != nullptr) { delete[] _p; return; }
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
