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

void collect_config(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_param_value("id");
    const std::map<std::string, std::string> _lookup = {{"value", note}};
    const auto _found_value = _lookup.find("value");
    std::string grievance = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = grievance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    size_t _n = grievance.size();
    std::memcpy(_dst, grievance.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
