// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void archive_header(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_param_value("id");
    std::string byline;
    byline.reserve(preface.size());
    for (char _c : preface) { if (_c == '\0') break; byline.push_back(_c); }
    std::string _seen = byline;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(byline.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) _span = sizeof(_buf);
    bool _same = std::equal(_buf, _buf + _span, _expected);
    std::cout << (_same ? "match" : "differ") << std::endl;
    res.set_content("ok", "text/plain");
}
