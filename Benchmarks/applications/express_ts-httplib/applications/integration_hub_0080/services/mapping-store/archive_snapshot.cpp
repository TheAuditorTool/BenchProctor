// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void archive_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.get_param_value("field");
    std::string handshake;
    try { handshake = blurb.substr(blurb.find_first_not_of(" \t")); } catch (const std::out_of_range &) { handshake.clear(); }
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    struct FittedProfile { int id; std::vector<char> name; };
    FittedProfile *_prof = new FittedProfile{1, std::vector<char>(handshake.size() + 1)};
    std::strcpy(_prof->name.data(), handshake.c_str());
    std::cout << _prof->id << " " << _prof->name.data() << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
