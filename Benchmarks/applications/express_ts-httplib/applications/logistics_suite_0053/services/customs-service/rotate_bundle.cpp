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

void rotate_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_param_value("id");
    std::string parcel = !heading.empty() ? heading : std::string();
    std::string _seen = parcel;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32] = "greeting: ";
    std::strcat(_dst, parcel.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
