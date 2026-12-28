// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void collect_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_header_value("User-Agent");
    std::string dunning = !citation.empty() ? citation : std::string();
    std::string _seen = dunning;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    if (!dunning.empty()) _x = (int)dunning[0];
    std::cout << (_x + (int)dunning.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
