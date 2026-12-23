// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void load_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_header_value("X-Custom-Header");
    std::string persona;
    if (!citation.empty()) persona = citation;
    std::string _seen = persona;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    if (!persona.empty()) _x = (int)persona[0];
    std::cout << (_x + (int)persona.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
