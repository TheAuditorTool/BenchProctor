// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void collect_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_param_value("field");
    std::string remittance;
    remittance.reserve(paragraph.size());
    for (char _c : paragraph) { if (_c == '\0') break; remittance.push_back(_c); }
    std::string _seen = remittance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _name[16] = "";
    if (remittance.size() < sizeof(_name) && std::sscanf(remittance.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
