// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <memory>
#include <pwd.h>
#include "httplib.h"

void format_trace(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_param_value("field");
    std::string::size_type _trim_end = heading.size();
    while (_trim_end > 0 && (heading[_trim_end - 1] == ' ' || heading[_trim_end - 1] == '\t')) --_trim_end;
    std::string cohort = heading.substr(0, _trim_end);
    std::string _seen = cohort;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::unique_ptr<char[]> _p(new char[cohort.size() + 1]);
    std::strcpy(_p.get(), cohort.c_str());
    if (std::strchr(_p.get(), ';') != nullptr) return;
    std::cout << _p.get() << std::endl;
    res.set_content("ok", "text/plain");
}
