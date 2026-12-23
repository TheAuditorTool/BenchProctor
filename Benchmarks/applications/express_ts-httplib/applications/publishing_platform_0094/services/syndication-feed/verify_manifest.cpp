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

void verify_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_param_value("field");
    std::string _seen = excerpt;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    std::memset(&_x, 0, sizeof(_x));
    if (!excerpt.empty()) _x = (int)excerpt[0];
    std::cout << (_x + (int)excerpt.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
