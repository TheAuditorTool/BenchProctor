// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void export_record(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_param_value("id");
    std::string backorder;
    backorder.reserve(citation.size());
    for (char _c : citation) { if (_c == '\0') break; backorder.push_back(_c); }
    std::string _seen = backorder;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x = 0;
    if (!backorder.empty()) _x = (int)backorder[0];
    std::cout << (_x + (int)backorder.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
