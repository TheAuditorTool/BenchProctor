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
#include "httplib.h"

void merge_metric(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_param_value("field");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string gauge = _bounded(notice);
    std::string _seen = gauge;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    static const char _greeting[] = "greeting: ";
    std::vector<char> _dst(sizeof(_greeting) + gauge.size());
    std::memcpy(_dst.data(), _greeting, sizeof(_greeting));
    std::strcat(_dst.data(), gauge.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
