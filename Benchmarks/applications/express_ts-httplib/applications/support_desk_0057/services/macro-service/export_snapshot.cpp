// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void export_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_param_value("field");
    std::string _seen = note;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x = 0;
    if (!note.empty()) _x = (int)note[0];
    std::cout << (_x + (int)note.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
