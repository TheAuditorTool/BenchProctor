// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void normalize_report(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_param_value("field");
    const std::map<std::string, std::string> _lookup = {{"value", preface}};
    const auto _found_value = _lookup.find("value");
    std::string handshake = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    std::string::size_type _w = handshake.copy(_dst, sizeof(_dst) - 1);
    _dst[_w] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
