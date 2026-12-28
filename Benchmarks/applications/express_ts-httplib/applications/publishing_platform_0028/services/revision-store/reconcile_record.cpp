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

void reconcile_record(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("X-Custom-Header");
    std::string byline;
    try { byline = phrase.substr(phrase.find_first_not_of(" \t")); } catch (const std::out_of_range &) { byline.clear(); }
    std::string _seen = byline;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32] = "greeting: ";
    if (std::strlen(_dst) + byline.size() < sizeof(_dst)) std::strcat(_dst, byline.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
