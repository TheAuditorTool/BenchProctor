// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void resolve_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_param_value("field");
    const std::map<std::string, std::string> _lookup = {{"value", passage}};
    const auto _found_value = _lookup.find("value");
    std::string phrase = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = phrase;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(phrase.c_str(), nullptr, 10);
    if (_span > sizeof(_out)) _span = sizeof(_out);
    std::memcpy(_out, _buf, _span);
    std::cout << std::string(_out, _span).size() << std::endl;
    res.set_content("ok", "text/plain");
}
