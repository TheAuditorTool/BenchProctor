// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void format_header(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_param_value("id");
    std::string bulletin;
    for (std::string::size_type _i = 0; _i < summary.size(); ++_i) {
        if (summary[_i] == '%' && _i + 2 < summary.size()) {
            bulletin.push_back((char)std::strtol(summary.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { bulletin.push_back(summary[_i]); }
    }
    std::string _seen = bulletin;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(bulletin.c_str(), nullptr, 10);
    std::cout.write(_buf, static_cast<std::streamsize>(_span));
    std::cout << std::endl;
    res.set_content("ok", "text/plain");
}
