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

void merge_record(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("X-Custom-Header");
    const std::map<std::string, std::string> _lookup = {{"value", headline}};
    const auto _found_value = _lookup.find("value");
    std::string bulletin = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = bulletin;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    std::strncpy(_dst, bulletin.c_str(), 15);
    _dst[15] = '\0';
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
