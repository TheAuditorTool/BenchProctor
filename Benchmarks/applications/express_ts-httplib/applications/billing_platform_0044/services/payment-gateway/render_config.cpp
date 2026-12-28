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

void render_config(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_param_value("id");
    std::string remittance;
    for (std::string::size_type _i = 0; _i < paragraph.size(); ++_i) {
        if (paragraph[_i] == '%' && _i + 2 < paragraph.size()) {
            remittance.push_back((char)std::strtol(paragraph.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { remittance.push_back(paragraph[_i]); }
    }
    std::string _seen = remittance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_parts[2];
    _parts[0] = new char[remittance.size() + 1];
    std::strcpy(_parts[0], remittance.c_str());
    _parts[1] = _parts[0];
    _parts[0] = nullptr;
    std::cout << _parts[1] << std::endl;
    for (int _k = 0; _k < 2; _k++) delete[] _parts[_k];
    res.set_content("ok", "text/plain");
}
