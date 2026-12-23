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
#include "httplib.h"

void format_supplier(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_param_value("id");
    std::string restock;
    for (std::string::size_type _i = 0; _i < heading.size(); ++_i) {
        if (heading[_i] == '%' && _i + 2 < heading.size()) {
            restock.push_back((char)std::strtol(heading.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { restock.push_back(heading[_i]); }
    }
    std::string _seen = restock;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(restock.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) _span = sizeof(_buf);
    std::memcpy(_out, _buf, _span);
    std::cout << std::string(_out, _span).size() << std::endl;
    res.set_content("ok", "text/plain");
}
