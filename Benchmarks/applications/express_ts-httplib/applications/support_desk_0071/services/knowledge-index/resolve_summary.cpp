// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void resolve_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_header_value("X-Custom-Header");
    std::string grievance = !memo.empty() ? memo : std::string();
    std::string _seen = grievance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    static const char _greeting[] = "greeting: ";
    std::vector<char> _dst(sizeof(_greeting) + grievance.size());
    std::memcpy(_dst.data(), _greeting, sizeof(_greeting));
    std::strcat(_dst.data(), grievance.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
