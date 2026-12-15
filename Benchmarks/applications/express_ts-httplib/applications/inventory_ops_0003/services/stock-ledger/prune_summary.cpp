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

void prune_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_param_value("field");
    const std::map<std::string, std::string> _lookup = {{"value", notice}};
    const auto _found_value = _lookup.find("value");
    std::string restock = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = restock;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    std::memset(&_x, 0, sizeof(_x));
    if (!restock.empty()) _x = (int)restock[0];
    std::cout << (_x + (int)restock.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
