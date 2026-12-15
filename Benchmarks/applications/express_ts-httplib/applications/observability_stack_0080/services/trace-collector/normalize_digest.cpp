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

void normalize_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_param_value("field");
    const std::map<std::string, std::string> _lookup = {{"value", snippet}};
    const auto _found_value = _lookup.find("value");
    std::string gauge = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = gauge;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const int _need = std::snprintf(nullptr, 0, "user=%s", gauge.c_str());
    if (_need < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::vector<char> _dst(static_cast<std::size_t>(_need) + 1);
    std::sprintf(_dst.data(), "user=%s", gauge.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
