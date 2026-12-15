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

void rotate_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string quotation = req.get_param_value("id");
    std::string grievance;
    switch (quotation.empty() ? '\0' : quotation[0]) {
        case '\0':
            grievance.clear();
            break;
        default:
            grievance = quotation;
            break;
    }
    std::string _seen = grievance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    std::string::size_type _k = grievance.copy(_dst, 15);
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
