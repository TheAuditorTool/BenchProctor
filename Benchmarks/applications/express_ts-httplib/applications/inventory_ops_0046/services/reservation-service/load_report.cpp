// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void load_report(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("User-Agent");
    std::string restock = cpp_own(snippet);
    std::string _seen = restock;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x = 0;
    if (!restock.empty()) _x = (int)restock[0];
    std::cout << (_x + (int)restock.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
