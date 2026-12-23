// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void render_payout(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_param_value("field");
    std::string _seen = subject;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _name[16] = "";
    if (subject.size() < sizeof(_name) && std::sscanf(subject.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
