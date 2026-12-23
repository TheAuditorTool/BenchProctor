// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void load_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string footnote = req.get_header_value("User-Agent");
    std::string consignment;
    try { consignment = footnote.substr(footnote.find_first_not_of(" \t")); } catch (const std::out_of_range &) { consignment.clear(); }
    std::string _seen = consignment;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[32];
    std::sprintf(_dst, "user=%s", consignment.c_str());
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
