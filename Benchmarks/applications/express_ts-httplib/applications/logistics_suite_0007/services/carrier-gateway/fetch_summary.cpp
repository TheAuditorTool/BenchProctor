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

void fetch_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string footnote = req.get_header_value("X-Custom-Header");
    std::string consignment;
    consignment.reserve(footnote.size());
    for (char _c : footnote) { if (_c == '\0') break; consignment.push_back(_c); }
    std::string _seen = consignment;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    std::memset(&_x, 0, sizeof(_x));
    if (!consignment.empty()) _x = (int)consignment[0];
    std::cout << (_x + (int)consignment.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
