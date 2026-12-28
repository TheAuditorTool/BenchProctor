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

void compact_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_param_value("id");
    const std::map<std::string, std::string> _lookup = {{"value", subject}};
    const auto _found_value = _lookup.find("value");
    std::string persona = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = persona;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    if (!persona.empty()) _x = (int)persona[0];
    std::cout << (_x + (int)persona.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
