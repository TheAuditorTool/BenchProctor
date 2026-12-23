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

void reconcile_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_param_value("id");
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
    char *_parts[2];
    _parts[0] = new char[parcel.size() + 1];
    std::strcpy(_parts[0], parcel.c_str());
    _parts[1] = _parts[0];
    _parts[0] = nullptr;
    std::cout << _parts[1] << std::endl;
    for (int _k = 0; _k < 2; _k++) delete[] _parts[_k];
    res.set_content("ok", "text/plain");
}
