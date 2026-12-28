// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_config(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_param_value("field");
    std::string byline;
    byline.reserve(phrase.size());
    for (char _c : phrase) { if (_c == '\0') break; byline.push_back(_c); }
    std::string _seen = byline;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x = 0;
    if (!byline.empty()) _x = (int)byline[0];
    std::cout << (_x + (int)byline.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
