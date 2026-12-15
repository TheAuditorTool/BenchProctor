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

void publish_channel(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("X-Custom-Header");
    std::string bulletin;
    bulletin.reserve(snippet.size());
    for (char _c : snippet) { if (_c == '\0') break; bulletin.push_back(_c); }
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
