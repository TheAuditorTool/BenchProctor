// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void publish_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("field");
    std::string::size_type _trim_end = headline.size();
    while (_trim_end > 0 && (headline[_trim_end - 1] == ' ' || headline[_trim_end - 1] == '\t')) --_trim_end;
    std::string verdict = headline.substr(0, _trim_end);
    std::string _seen = verdict;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32];
    std::snprintf(_dst, sizeof(_dst), "user=%s", verdict.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
