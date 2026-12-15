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
#include <map>
#include "httplib.h"

void verify_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_header_value("User-Agent");
    const std::map<std::string, std::string> _lookup = {{"value", passage}};
    const auto _found_value = _lookup.find("value");
    std::string grievance = _found_value != _lookup.end() ? _found_value->second : std::string();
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
