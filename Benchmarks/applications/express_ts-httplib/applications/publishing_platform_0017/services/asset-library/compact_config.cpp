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

void compact_config(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_param_value("field");
    std::string addendum;
    try { addendum = summary.substr(summary.find_first_not_of(" \t")); } catch (const std::out_of_range &) { addendum.clear(); }
    std::string _seen = addendum;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    if (!addendum.empty()) _x = (int)addendum[0];
    std::cout << (_x + (int)addendum.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
