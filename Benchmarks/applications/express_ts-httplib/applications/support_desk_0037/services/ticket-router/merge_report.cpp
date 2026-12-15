// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_report(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_param_value("field");
    std::string inquiry;
    switch (tagline.empty() ? '\0' : tagline[0]) {
        case '\0':
            inquiry.clear();
            break;
        default:
            inquiry = tagline;
            break;
    }
    std::string _seen = inquiry;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[inquiry.size() + 1];
    std::strcpy(_p, inquiry.c_str());
    std::cout << _p << std::endl;
    if (std::strchr(_p, ';') != nullptr) delete[] _p;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
