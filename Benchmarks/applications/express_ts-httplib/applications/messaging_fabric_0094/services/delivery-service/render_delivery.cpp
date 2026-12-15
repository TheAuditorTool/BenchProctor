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

void render_delivery(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_param_value("id");
    std::string bulletin;
    switch (remark.empty() ? '\0' : remark[0]) {
        case '\0':
            bulletin.clear();
            break;
        default:
            bulletin = remark;
            break;
    }
    std::string _seen = bulletin;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    size_t _n = bulletin.size();
    char *_dst = new char[_n + 1];
    std::memcpy(_dst, bulletin.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
