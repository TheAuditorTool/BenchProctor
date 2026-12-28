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

struct Payload { std::string value; };

void summarize_syndication(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("User-Agent");
    Payload _pd{preface};
    std::string byline = _pd.value;
    std::string _seen = byline;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    std::strcpy(_dst, byline.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
