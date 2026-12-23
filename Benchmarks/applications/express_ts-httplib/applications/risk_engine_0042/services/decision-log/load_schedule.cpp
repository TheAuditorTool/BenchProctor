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

void load_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_header_value("X-Custom-Header");
    std::string verdict = cpp_own(notice);
    std::string _seen = verdict;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::vector<char> _name(verdict.size() + 1);
    if (std::sscanf(verdict.c_str(), "%s", _name.data()) == 1) std::cout << _name.data() << std::endl;
    res.set_content("ok", "text/plain");
}
