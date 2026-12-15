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

void validate_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_param_value("id");
    const std::map<std::string, std::string> _lookup = {{"value", remark}};
    const auto _found_value = _lookup.find("value");
    std::string bulletin = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = bulletin;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32] = "greeting: ";
    std::strcat(_dst, bulletin.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
