// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_report(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_param_value("field");
    std::string parcel;
    for (std::string::size_type _i = 0; _i < summary.size(); ++_i) {
        if (summary[_i] == '%' && _i + 2 < summary.size()) {
            parcel.push_back((char)std::strtol(summary.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { parcel.push_back(summary[_i]); }
    }
    std::string _seen = parcel;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    std::string::size_type _w = parcel.copy(_dst, sizeof(_dst) - 1);
    _dst[_w] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
