// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void publish_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_header_value("User-Agent");
    std::string byline;
    try { byline = synopsis.substr(synopsis.find_first_not_of(" \t")); } catch (const std::out_of_range &) { byline.clear(); }
    std::string _seen = byline;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    size_t _n = byline.size();
    char *_dst = new char[_n + 1];
    std::memcpy(_dst, byline.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
