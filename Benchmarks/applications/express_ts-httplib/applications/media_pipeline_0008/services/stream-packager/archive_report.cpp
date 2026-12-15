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

struct Payload { std::string value; };

void archive_report(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_param_value("field");
    Payload _pd{note};
    std::string montage = _pd.value;
    std::string _seen = montage;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x = 0;
    if (!montage.empty()) _x = (int)montage[0];
    std::cout << (_x + (int)montage.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
