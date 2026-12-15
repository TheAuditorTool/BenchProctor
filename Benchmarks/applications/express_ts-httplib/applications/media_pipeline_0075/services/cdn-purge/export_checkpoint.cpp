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

struct ProfileRecord { int id; char name[16]; };

void export_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("User-Agent");
    std::string::size_type _trim_end = remark.size();
    while (_trim_end > 0 && (remark[_trim_end - 1] == ' ' || remark[_trim_end - 1] == '\t')) --_trim_end;
    std::string montage = remark.substr(0, _trim_end);
    std::string _seen = montage;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    if (montage.size() < sizeof(_prof->name)) std::strcpy(_prof->name, montage.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
