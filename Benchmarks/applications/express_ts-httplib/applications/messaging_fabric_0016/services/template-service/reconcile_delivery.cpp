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

void reconcile_delivery(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.get_param_value("field");
    std::string bulletin;
    for (std::string::size_type _i = 0; _i < transcript.size(); ++_i) {
        if (transcript[_i] == '%' && _i + 2 < transcript.size()) {
            bulletin.push_back((char)std::strtol(transcript.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { bulletin.push_back(transcript[_i]); }
    }
    std::string _seen = bulletin;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[bulletin.size() + 1];
    std::strcpy(_p, bulletin.c_str());
    std::cout << _p << std::endl;
    char *_rejected = nullptr;
    if (std::strchr(_p, ';') != nullptr) { _rejected = _p; _p = nullptr; }
    delete[] _p;
    delete[] _rejected;
    res.set_content("ok", "text/plain");
}
