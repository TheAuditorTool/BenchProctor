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

void format_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_param_value("field");
    std::string::size_type _trim_end = summary.size();
    while (_trim_end > 0 && (summary[_trim_end - 1] == ' ' || summary[_trim_end - 1] == '\t')) --_trim_end;
    std::string addendum = summary.substr(0, _trim_end);
    std::string _seen = addendum;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    static const char _greeting[] = "greeting: ";
    std::vector<char> _dst(sizeof(_greeting) + addendum.size());
    std::memcpy(_dst.data(), _greeting, sizeof(_greeting));
    std::strcat(_dst.data(), addendum.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
