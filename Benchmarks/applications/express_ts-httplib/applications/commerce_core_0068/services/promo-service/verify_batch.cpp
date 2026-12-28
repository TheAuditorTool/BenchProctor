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

void verify_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_header_value("User-Agent");
    std::string backorder;
    try { backorder = citation.substr(citation.find_first_not_of(" \t")); } catch (const std::out_of_range &) { backorder.clear(); }
    std::string _seen = backorder;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    std::memset(&_x, 0, sizeof(_x));
    if (!backorder.empty()) _x = (int)backorder[0];
    std::cout << (_x + (int)backorder.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
