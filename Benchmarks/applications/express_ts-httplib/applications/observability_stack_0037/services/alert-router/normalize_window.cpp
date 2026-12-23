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

void normalize_window(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("User-Agent");
    std::string gauge;
    gauge.reserve(snippet.size());
    for (char _c : snippet) { if (_c == '\0') break; gauge.push_back(_c); }
    std::string _seen = gauge;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[gauge.size() + 1];
    std::strcpy(_p, gauge.c_str());
    if (std::strchr(_p, ';') != nullptr) { delete[] _p; return; }
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
