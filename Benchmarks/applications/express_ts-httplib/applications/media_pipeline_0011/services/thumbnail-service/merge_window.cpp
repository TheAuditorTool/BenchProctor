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

void merge_window(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_header_value("X-Custom-Header");
    std::string rendition;
    rendition.reserve(memo.size());
    for (char _c : memo) { if (_c == '\0') break; rendition.push_back(_c); }
    std::string _seen = rendition;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    size_t _n = rendition.size();
    std::memcpy(_dst, rendition.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
