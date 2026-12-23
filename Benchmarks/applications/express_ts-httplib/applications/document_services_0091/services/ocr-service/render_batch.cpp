// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void render_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_header_value("X-Custom-Header");
    std::string _seen = tagline;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    struct FittedProfile { int id; std::vector<char> name; };
    FittedProfile *_prof = new FittedProfile{1, std::vector<char>(tagline.size() + 1)};
    std::strcpy(_prof->name.data(), tagline.c_str());
    std::cout << _prof->id << " " << _prof->name.data() << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
