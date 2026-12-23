// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_macro(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.get_param_value("field");
    std::string inquiry = blurb;
    inquiry.erase(inquiry.begin(), std::find_if(inquiry.begin(), inquiry.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _seen = inquiry;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    bool _x_set = false;
    if (!inquiry.empty()) { _x = (int)inquiry[0]; _x_set = true; }
    if (_x_set) std::cout << (_x + (int)inquiry.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
