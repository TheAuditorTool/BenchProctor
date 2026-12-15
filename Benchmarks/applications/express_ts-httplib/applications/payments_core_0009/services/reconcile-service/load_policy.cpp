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

void load_policy(const httplib::Request &req, httplib::Response &res)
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
    char *_parts[2];
    _parts[0] = new char[ledger.size() + 1];
    std::strcpy(_parts[0], ledger.c_str());
    _parts[1] = std::strchr(_parts[0], ';') != nullptr ? _parts[0] : nullptr;
    std::cout << _parts[0] << std::endl;
    for (int _k = 0; _k < 2; _k++) delete[] _parts[_k];
    res.set_content("ok", "text/plain");
}
