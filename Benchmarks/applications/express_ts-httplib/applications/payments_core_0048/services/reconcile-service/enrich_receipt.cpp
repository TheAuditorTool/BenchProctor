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

void enrich_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_param_value("id");
    std::string disbursement;
    for (std::string::size_type _i = 0; _i < tagline.size(); ++_i) {
        if (tagline[_i] == '%' && _i + 2 < tagline.size()) {
            disbursement.push_back((char)std::strtol(tagline.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { disbursement.push_back(tagline[_i]); }
    }
    std::string _seen = disbursement;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[32];
    if (disbursement.size() < 32 - 5) std::sprintf(_dst, "user=%s", disbursement.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
