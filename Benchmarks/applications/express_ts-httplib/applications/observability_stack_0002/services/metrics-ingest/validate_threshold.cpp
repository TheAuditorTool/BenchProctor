// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void validate_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("X-Custom-Header");
    const std::map<std::string, std::string> _lookup = {{"value", headline}};
    const auto _found_value = _lookup.find("value");
    std::string cohort = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = cohort;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x = 0;
    if (!cohort.empty()) _x = (int)cohort[0];
    std::cout << (_x + (int)cohort.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
