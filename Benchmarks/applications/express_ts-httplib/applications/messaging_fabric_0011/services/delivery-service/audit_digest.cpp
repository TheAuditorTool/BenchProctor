// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void audit_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("X-Custom-Header");
    std::string bulletin;
    bulletin.reserve(headline.size());
    for (char _c : headline) { if (_c == '\0') break; bulletin.push_back(_c); }
    std::string _seen = bulletin;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    std::string::size_type _k = 0;
    for (; _k < bulletin.size(); ++_k) _dst[_k] = bulletin[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
