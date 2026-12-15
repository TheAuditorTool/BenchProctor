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

void normalize_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_param_value("id");
    const std::map<std::string, std::string> _lookup = {{"value", snippet}};
    const auto _found_value = _lookup.find("value");
    std::string verdict = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = verdict;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[verdict.size() + 1];
    std::strcpy(_dst, verdict.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
