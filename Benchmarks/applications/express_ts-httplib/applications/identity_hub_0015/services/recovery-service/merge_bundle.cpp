// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_param_value("field");
    std::string persona = !citation.empty() ? citation : std::string();
    std::string _seen = persona;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32];
    std::sprintf(_dst, "user=%s", persona.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
