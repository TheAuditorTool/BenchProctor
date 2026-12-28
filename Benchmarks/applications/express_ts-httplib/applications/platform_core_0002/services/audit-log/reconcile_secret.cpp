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

void reconcile_secret(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_param_value("field");
    const std::map<std::string, std::string> _lookup = {{"value", subject}};
    const auto _found_value = _lookup.find("value");
    std::string persona = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = persona;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[persona.size() + 1];
    std::strcpy(_p, persona.c_str());
    std::cout << _p << std::endl;
    do {
        if (std::strchr(_p, ';') != nullptr) break;
        std::cout << std::strlen(_p) << std::endl;
    } while (0);
    delete[] _p;
    res.set_content("ok", "text/plain");
}
