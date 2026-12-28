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

void build_header(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_param_value("id");
    std::string rendition;
    for (std::string::size_type _i = 0; _i < remark.size(); ++_i) {
        if (remark[_i] == '%' && _i + 2 < remark.size()) {
            rendition.push_back((char)std::strtol(remark.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { rendition.push_back(remark[_i]); }
    }
    std::string _seen = rendition;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    size_t _n = rendition.size();
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    else _mode = 0;
    std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
