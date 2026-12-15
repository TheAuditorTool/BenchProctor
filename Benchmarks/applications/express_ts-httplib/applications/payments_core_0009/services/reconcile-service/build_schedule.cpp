// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("id");
    std::string ledger;
    for (std::string::size_type _i = 0; _i < headline.size(); ++_i) {
        if (headline[_i] == '%' && _i + 2 < headline.size()) {
            ledger.push_back((char)std::strtol(headline.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { ledger.push_back(headline[_i]); }
    }
    std::string _seen = ledger;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    std::strncpy(_dst, ledger.c_str(), 15);
    _dst[15] = '\0';
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
