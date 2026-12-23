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

void reconcile_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("id");
    std::string persona = !headline.empty() ? headline : std::string();
    std::string _seen = persona;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    struct FittedProfile { int id; std::vector<char> name; };
    FittedProfile *_prof = new FittedProfile{1, std::vector<char>(persona.size() + 1)};
    std::strcpy(_prof->name.data(), persona.c_str());
    std::cout << _prof->id << " " << _prof->name.data() << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
