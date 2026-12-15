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

void enrich_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.get_header_value("User-Agent");
    const std::map<std::string, std::string> _lookup = {{"value", transcript}};
    const auto _found_value = _lookup.find("value");
    std::string voucher = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = voucher;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[voucher.size() + 1];
    std::strcpy(_p, voucher.c_str());
    std::cout << _p << std::endl;
    if (std::strchr(_p, ';') != nullptr) { delete[] _p; return; }
    delete[] _p;
    res.set_content("ok", "text/plain");
}
