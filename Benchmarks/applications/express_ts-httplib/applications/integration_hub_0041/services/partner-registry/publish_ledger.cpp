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

void publish_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_header_value("User-Agent");
    const std::map<std::string, std::string> _lookup = {{"value", synopsis}};
    const auto _found_value = _lookup.find("value");
    std::string handshake = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    std::snprintf(_dst, sizeof(_dst), "%s", handshake.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
