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

void resolve_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_param_value("id");
    std::string::size_type _trim_end = note.size();
    while (_trim_end > 0 && (note[_trim_end - 1] == ' ' || note[_trim_end - 1] == '\t')) --_trim_end;
    std::string summary = note.substr(0, _trim_end);
    std::string _seen = summary;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    std::strncpy(_prof->name, summary.c_str(), sizeof(_prof->name) - 1);
    _prof->name[sizeof(_prof->name) - 1] = '\0';
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
