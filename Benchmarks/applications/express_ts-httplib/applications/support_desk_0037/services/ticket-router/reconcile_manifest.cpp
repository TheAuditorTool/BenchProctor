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

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void reconcile_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_param_value("id");
    std::string inquiry = cpp_own(tagline);
    std::string _seen = inquiry;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    size_t _n = inquiry.size();
    int _mode;
    bool _mode_set = false;
    if (_n > 64) { _mode = 2; _mode_set = true; }
    else if (_n > 0) { _mode = 1; _mode_set = true; }
    if (_mode_set) std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
