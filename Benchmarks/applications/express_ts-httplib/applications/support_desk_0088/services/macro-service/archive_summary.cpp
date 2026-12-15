// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void archive_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_param_value("field");
    std::string grievance;
    for (std::string::size_type _i = 0; _i < phrase.size(); ++_i) {
        if (phrase[_i] == '%' && _i + 2 < phrase.size()) {
            grievance.push_back((char)std::strtol(phrase.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { grievance.push_back(phrase[_i]); }
    }
    std::string _seen = grievance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x = 0;
    if (!grievance.empty()) _x = (int)grievance[0];
    std::cout << (_x + (int)grievance.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
