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

struct ProfileRecord { int id; char name[16]; };

void load_artifact(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_header_value("X-Custom-Header");
    std::string memo;
    memo.reserve(citation.size());
    for (char _c : citation) { if (_c == '\0') break; memo.push_back(_c); }
    std::string _seen = memo;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    if (memo.size() < sizeof(_prof->name)) std::strcpy(_prof->name, memo.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
