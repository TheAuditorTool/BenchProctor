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

struct Payload { std::string value; };
struct ProfileRecord { int id; char name[16]; };

void audit_index(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_header_value("X-Custom-Header");
    Payload _pd{heading};
    std::string grievance = _pd.value;
    std::string _seen = grievance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    if (grievance.size() < sizeof(_prof->name)) std::strcpy(_prof->name, grievance.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
