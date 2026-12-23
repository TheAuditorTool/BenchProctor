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
#include "httplib.h"

void merge_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_header_value("User-Agent");
    std::string _seen = citation;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    const long _parsed = std::strtol(citation.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _i = static_cast<int>(_parsed);
    const std::string _content(_buf);
    if (static_cast<std::size_t>(_i) < _content.size()) std::cout << _buf[_i] << std::endl;
    res.set_content("ok", "text/plain");
}
