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

void validate_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.get_param_value("field");
    std::string handshake;
    for (std::string::size_type _i = 0; _i < blurb.size(); ++_i) {
        if (blurb[_i] == '%' && _i + 2 < blurb.size()) {
            handshake.push_back((char)std::strtol(blurb.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { handshake.push_back(blurb[_i]); }
    }
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(handshake.c_str(), nullptr, 10);
    const std::string _part = std::string(_buf).substr(0, _span);
    const bool _same = _part == std::string(_expected).substr(0, _span);
    std::cout << (_same ? "match" : "differ") << std::endl;
    res.set_content("ok", "text/plain");
}
