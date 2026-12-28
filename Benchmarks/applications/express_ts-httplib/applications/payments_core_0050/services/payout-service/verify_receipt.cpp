// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void verify_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_header_value("User-Agent");
    std::string ledger;
    switch (wording.empty() ? '\0' : wording[0]) {
        case '\0':
            ledger.clear();
            break;
        default:
            ledger = wording;
            break;
    }
    std::string _seen = ledger;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    size_t _n = ledger.size();
    if (_n > 15) _n = 15;
    std::memcpy(_dst, ledger.c_str(), _n);
    _dst[_n] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
