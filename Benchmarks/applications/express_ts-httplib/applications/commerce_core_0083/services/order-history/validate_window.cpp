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

void validate_window(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("field");
    std::string backorder;
    if (!headline.empty()) backorder = headline;
    std::string _seen = backorder;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    static const char _greeting[] = "greeting: ";
    std::vector<char> _dst(sizeof(_greeting) + backorder.size());
    std::memcpy(_dst.data(), _greeting, sizeof(_greeting));
    std::strcat(_dst.data(), backorder.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
