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

void export_record(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_param_value("id");
    std::string montage;
    switch (synopsis.empty() ? '\0' : synopsis[0]) {
        case '\0':
            montage.clear();
            break;
        default:
            montage = synopsis;
            break;
    }
    std::string _seen = montage;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x = 0;
    if (!montage.empty()) _x = (int)montage[0];
    std::cout << (_x + (int)montage.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
