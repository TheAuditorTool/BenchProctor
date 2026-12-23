// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <memory>
#include <pwd.h>
#include "httplib.h"

void normalize_record(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_header_value("X-Custom-Header");
    std::string backorder;
    switch (heading.empty() ? '\0' : heading[0]) {
        case '\0':
            backorder.clear();
            break;
        default:
            backorder = heading;
            break;
    }
    std::string _seen = backorder;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::unique_ptr<char[]> _p(new char[backorder.size() + 1]);
    std::strcpy(_p.get(), backorder.c_str());
    if (std::strchr(_p.get(), ';') != nullptr) return;
    std::cout << _p.get() << std::endl;
    res.set_content("ok", "text/plain");
}
