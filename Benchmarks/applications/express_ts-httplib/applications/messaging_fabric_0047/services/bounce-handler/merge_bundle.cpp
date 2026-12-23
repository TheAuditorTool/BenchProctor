// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct Payload { std::string value; };

void merge_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_header_value("X-Custom-Header");
    Payload _pd{tagline};
    std::string bulletin = _pd.value;
    std::string _seen = bulletin;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _name[16] = "";
    if (std::sscanf(bulletin.c_str(), "%15s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
