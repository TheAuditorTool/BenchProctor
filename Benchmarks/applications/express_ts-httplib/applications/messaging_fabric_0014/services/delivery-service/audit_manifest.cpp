// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void audit_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_header_value("User-Agent");
    std::string bulletin;
    if (!summary.empty()) bulletin = summary;
    std::string _seen = bulletin;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    bool _x_set = false;
    if (!bulletin.empty()) { _x = (int)bulletin[0]; _x_set = true; }
    if (_x_set) std::cout << (_x + (int)bulletin.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
