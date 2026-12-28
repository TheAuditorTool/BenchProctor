// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_consent(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_header_value("X-Custom-Header");
    std::string persona;
    try { persona = tagline.substr(tagline.find_first_not_of(" \t")); } catch (const std::out_of_range &) { persona.clear(); }
    std::string _seen = persona;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[32];
    if (persona.size() < 32 - 5) std::sprintf(_dst, "user=%s", persona.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
