// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_param_value("id");
    std::string remittance;
    remittance.reserve(caption.size());
    for (char _c : caption) { if (_c == '\0') break; remittance.push_back(_c); }
    std::string _seen = remittance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32];
    std::snprintf(_dst, sizeof(_dst), "user=%s", remittance.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
