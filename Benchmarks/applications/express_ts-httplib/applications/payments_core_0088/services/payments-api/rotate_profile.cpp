// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_header_value("User-Agent");
    std::string remittance;
    try { remittance = subject.substr(subject.find_first_not_of(" \t")); } catch (const std::out_of_range &) { remittance.clear(); }
    std::string _seen = remittance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    size_t _n = remittance.size();
    std::memcpy(_dst, remittance.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
