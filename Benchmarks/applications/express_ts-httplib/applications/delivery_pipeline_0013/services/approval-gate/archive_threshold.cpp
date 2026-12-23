// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void archive_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_param_value("field");
    std::string subject = !caption.empty() ? caption : std::string();
    std::string _seen = subject;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x = 0;
    if (!subject.empty()) _x = (int)subject[0];
    std::cout << (_x + (int)subject.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
