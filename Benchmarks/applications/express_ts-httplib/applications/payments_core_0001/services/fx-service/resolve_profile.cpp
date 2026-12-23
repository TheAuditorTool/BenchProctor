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

void resolve_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_param_value("field");
    std::string remittance;
    if (!phrase.empty()) remittance = phrase;
    std::string _seen = remittance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    size_t _n = remittance.size();
    if (_n > 15) _n = 15;
    std::memcpy(_dst, remittance.c_str(), _n);
    _dst[_n] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
