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

void resolve_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_param_value("field");
    const std::map<std::string, std::string> _lookup = {{"value", paragraph}};
    const auto _found_value = _lookup.find("value");
    std::string persona = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = persona;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x = 0;
    if (!persona.empty()) _x = (int)persona[0];
    std::cout << (_x + (int)persona.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
