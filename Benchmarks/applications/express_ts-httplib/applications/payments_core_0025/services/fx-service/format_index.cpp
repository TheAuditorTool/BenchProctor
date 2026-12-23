// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void format_index(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("field");
    std::string ledger;
    try { ledger = headline.substr(headline.find_first_not_of(" \t")); } catch (const std::out_of_range &) { ledger.clear(); }
    std::string _seen = ledger;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    std::string::size_type _w = ledger.copy(_dst, sizeof(_dst) - 1);
    _dst[_w] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
