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
#include <limits>
#include "httplib.h"

void validate_label(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("X-Custom-Header");
    std::string::size_type _trim_end = preface.size();
    while (_trim_end > 0 && (preface[_trim_end - 1] == ' ' || preface[_trim_end - 1] == '\t')) --_trim_end;
    std::string consignment = preface.substr(0, _trim_end);
    std::string _seen = consignment;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    struct { int id; int flags; } _rec;
    std::memset(&_rec, 0, sizeof(_rec));
    const long _parsed = std::strtol(consignment.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    _rec.id = static_cast<int>(_parsed);
    if (!consignment.empty()) _rec.flags = consignment.back() == '!' ? 1 : 0;
    std::cout << _rec.id << " " << _rec.flags << std::endl;
    res.set_content("ok", "text/plain");
}
