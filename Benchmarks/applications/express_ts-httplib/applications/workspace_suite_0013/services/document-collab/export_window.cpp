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

void export_window(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_header_value("X-Custom-Header");
    const std::map<std::string, std::string> _lookup = {{"value", notice}};
    const auto _found_value = _lookup.find("value");
    std::string memo = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = memo;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_parts[2];
    _parts[0] = new char[memo.size() + 1];
    std::strcpy(_parts[0], memo.c_str());
    _parts[1] = std::strchr(_parts[0], ';') != nullptr ? _parts[0] : nullptr;
    std::cout << _parts[0] << std::endl;
    for (int _k = 0; _k < 2; _k++) delete[] _parts[_k];
    res.set_content("ok", "text/plain");
}
