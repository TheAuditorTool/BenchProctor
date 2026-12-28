// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_param_value("id");
    std::string grievance;
    switch (snippet.empty() ? '\0' : snippet[0]) {
        case '\0':
            grievance.clear();
            break;
        default:
            grievance = snippet;
            break;
    }
    std::string _seen = grievance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _name[16] = "";
    if (std::sscanf(grievance.c_str(), "%15s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
