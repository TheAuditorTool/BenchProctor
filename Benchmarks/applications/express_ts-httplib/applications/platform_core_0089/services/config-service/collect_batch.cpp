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

void collect_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_param_value("field");
    std::string handshake;
    for (std::string::size_type _i = 0; _i < subtitle.size(); ++_i) {
        if (subtitle[_i] == '%' && _i + 2 < subtitle.size()) {
            handshake.push_back((char)std::strtol(subtitle.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { handshake.push_back(subtitle[_i]); }
    }
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    bool _x_set = false;
    if (!handshake.empty()) { _x = (int)handshake[0]; _x_set = true; }
    if (_x_set) std::cout << (_x + (int)handshake.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
