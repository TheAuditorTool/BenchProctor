// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <limits>
#include <map>
#include "httplib.h"

void compact_alert(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_header_value("User-Agent");
    const std::map<std::string, std::string> _lookup = {{"value", heading}};
    const auto _found_value = _lookup.find("value");
    std::string cohort = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = cohort;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    struct { int id; int flags; } _rec = { 0, 0 };
    const long _parsed = std::strtol(cohort.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    _rec.id = static_cast<int>(_parsed);
    if (!cohort.empty()) _rec.flags = cohort.back() == '!' ? 1 : 0;
    std::cout << _rec.id << " " << _rec.flags << std::endl;
    res.set_content("ok", "text/plain");
}
