// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_param_value("id");
    std::string remittance;
    for (std::string::size_type _i = 0; _i < caption.size(); ++_i) {
        if (caption[_i] == '%' && _i + 2 < caption.size()) {
            remittance.push_back((char)std::strtol(caption.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { remittance.push_back(caption[_i]); }
    }
    std::string _seen = remittance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(remittance.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    bool _same = std::equal(_buf, _buf + _span, _expected);
    std::cout << (_same ? "match" : "differ") << std::endl;
    res.set_content("ok", "text/plain");
}
