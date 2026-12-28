// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void resolve_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_param_value("id");
    std::string addendum;
    addendum.reserve(memo.size());
    for (char _c : memo) { if (_c == '\0') break; addendum.push_back(_c); }
    std::string _seen = addendum;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _name[16] = "";
    if (std::sscanf(addendum.c_str(), "%15s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
