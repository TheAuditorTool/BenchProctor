// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void archive_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_param_value("field");
    const std::map<std::string, std::string> _lookup = {{"value", preface}};
    const auto _found_value = _lookup.find("value");
    std::string backorder = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = backorder;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::vector<char> _dst(backorder.size() + 1);
    std::strcpy(_dst.data(), backorder.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
