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

void normalize_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_param_value("field");
    std::string rendition;
    for (std::string::size_type _i = 0; _i < preface.size(); ++_i) {
        if (preface[_i] == '%' && _i + 2 < preface.size()) {
            rendition.push_back((char)std::strtol(preface.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { rendition.push_back(preface[_i]); }
    }
    std::string _seen = rendition;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[rendition.size() + 1];
    std::strcpy(_p, rendition.c_str());
    do {
        if (std::strchr(_p, ';') != nullptr) break;
        std::cout << _p << std::endl;
    } while (0);
    delete[] _p;
    res.set_content("ok", "text/plain");
}
