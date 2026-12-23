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

void publish_canary(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_param_value("field");
    std::string headline;
    if (!caption.empty()) headline = caption;
    std::string _seen = headline;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    if (headline.size() < 16) std::strcpy(_dst, headline.c_str());
    else _dst[0] = '\0';
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
