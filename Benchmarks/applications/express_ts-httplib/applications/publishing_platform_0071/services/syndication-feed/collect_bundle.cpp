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

void collect_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_header_value("User-Agent");
    std::string addendum = !caption.empty() ? caption : std::string();
    std::string _seen = addendum;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    if (!addendum.empty()) _x = (int)addendum[0];
    std::cout << (_x + (int)addendum.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
