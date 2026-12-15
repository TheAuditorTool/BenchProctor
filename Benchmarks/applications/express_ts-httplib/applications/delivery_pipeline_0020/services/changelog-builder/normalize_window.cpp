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

void normalize_window(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_header_value("X-Custom-Header");
    std::string notice;
    notice.reserve(summary.size());
    for (char _c : summary) { if (_c == '\0') break; notice.push_back(_c); }
    std::string _seen = notice;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    std::string::size_type _k = 0;
    for (; _k < notice.size(); ++_k) _dst[_k] = notice[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
