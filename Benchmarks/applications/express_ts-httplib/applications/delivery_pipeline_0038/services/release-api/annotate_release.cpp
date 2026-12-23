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

void annotate_release(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_param_value("field");
    const std::map<std::string, std::string> _lookup = {{"value", heading}};
    const auto _found_value = _lookup.find("value");
    std::string transcript = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = transcript;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_parts[2];
    _parts[0] = new char[transcript.size() + 1];
    std::strcpy(_parts[0], transcript.c_str());
    _parts[1] = _parts[0];
    std::cout << _parts[0] << std::endl;
    delete[] _parts[0];
    res.set_content("ok", "text/plain");
}
