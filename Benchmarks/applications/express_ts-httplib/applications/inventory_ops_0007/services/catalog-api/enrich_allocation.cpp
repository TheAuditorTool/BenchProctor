// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <stdexcept>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void enrich_allocation(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_header_value("User-Agent");
    std::string backorder;
    try { backorder = notice.substr(notice.find_first_not_of(" \t")); } catch (const std::out_of_range &) { backorder.clear(); }
    std::string _seen = backorder;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[32];
    if (backorder.size() < 32 - 5) std::sprintf(_dst, "user=%s", backorder.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
