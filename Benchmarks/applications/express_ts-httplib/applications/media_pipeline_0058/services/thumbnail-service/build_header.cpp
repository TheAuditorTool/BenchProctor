// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void build_header(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_param_value("id");
    const std::map<std::string, std::string> _lookup = {{"value", memo}};
    const auto _found_value = _lookup.find("value");
    std::string rendition = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = rendition;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _name[16] = "";
    if (rendition.size() < sizeof(_name) && std::sscanf(rendition.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
