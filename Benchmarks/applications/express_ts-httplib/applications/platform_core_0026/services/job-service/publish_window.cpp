// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void publish_window(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_header_value("User-Agent");
    std::string _seen = note;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    std::memset(&_x, 0, sizeof(_x));
    if (!note.empty()) _x = (int)note[0];
    std::cout << (_x + (int)note.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
