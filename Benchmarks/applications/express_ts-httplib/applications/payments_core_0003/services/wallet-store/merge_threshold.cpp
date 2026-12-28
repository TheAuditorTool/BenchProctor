// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_header_value("X-Custom-Header");
    std::string remittance;
    switch (notice.empty() ? '\0' : notice[0]) {
        case '\0':
            remittance.clear();
            break;
        default:
            remittance = notice;
            break;
    }
    std::string _seen = remittance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32];
    std::sprintf(_dst, "user=%s", remittance.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
