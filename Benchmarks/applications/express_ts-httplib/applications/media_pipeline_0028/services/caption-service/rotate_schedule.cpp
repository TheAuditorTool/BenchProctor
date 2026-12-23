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

void rotate_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_header_value("User-Agent");
    std::string rendition = citation;
    rendition.erase(rendition.begin(), std::find_if(rendition.begin(), rendition.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _seen = rendition;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    if (rendition.size() < sizeof(_prof->name)) std::strcpy(_prof->name, rendition.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
