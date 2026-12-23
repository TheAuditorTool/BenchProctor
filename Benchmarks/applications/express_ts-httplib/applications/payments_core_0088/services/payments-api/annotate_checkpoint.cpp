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

void annotate_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_param_value("id");
    std::string remittance;
    for (std::string::size_type _i = 0; _i < subject.size(); ++_i) {
        if (subject[_i] == '%' && _i + 2 < subject.size()) {
            remittance.push_back((char)std::strtol(subject.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { remittance.push_back(subject[_i]); }
    }
    std::string _seen = remittance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    if (remittance.size() < 16) std::strcpy(_dst, remittance.c_str());
    else _dst[0] = '\0';
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
