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

void annotate_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_param_value("id");
    std::string bulletin;
    for (std::string::size_type _i = 0; _i < preface.size(); ++_i) {
        if (preface[_i] == '%' && _i + 2 < preface.size()) {
            bulletin.push_back((char)std::strtol(preface.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { bulletin.push_back(preface[_i]); }
    }
    std::string _seen = bulletin;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    const long _parsed = std::strtol(bulletin.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _i = static_cast<int>(_parsed);
    const std::string _content(_buf);
    if (static_cast<std::size_t>(_i) < _content.size()) std::cout << _buf[_i] << std::endl;
    res.set_content("ok", "text/plain");
}
