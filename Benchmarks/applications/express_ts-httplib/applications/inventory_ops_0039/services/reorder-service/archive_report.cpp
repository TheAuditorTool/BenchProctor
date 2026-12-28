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

void archive_report(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_param_value("field");
    std::string backorder;
    switch (snippet.empty() ? '\0' : snippet[0]) {
        case '\0':
            backorder.clear();
            break;
        default:
            backorder = snippet;
            break;
    }
    std::string _seen = backorder;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[backorder.size() + 1];
    std::strcpy(_p, backorder.c_str());
    std::cout << _p << std::endl;
    do {
        if (std::strchr(_p, ';') != nullptr) break;
        std::cout << std::strlen(_p) << std::endl;
    } while (0);
    delete[] _p;
    res.set_content("ok", "text/plain");
}
