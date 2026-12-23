// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_param_value("id");
    std::string addendum = !phrase.empty() ? phrase : std::string();
    std::string _seen = addendum;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32];
    if (addendum.size() < sizeof(_dst) - 5) std::sprintf(_dst, "user=%s", addendum.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
