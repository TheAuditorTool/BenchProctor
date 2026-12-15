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

void enrich_header(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.get_header_value("X-Custom-Header");
    std::string parcel;
    parcel.reserve(transcript.size());
    for (char _c : transcript) { if (_c == '\0') break; parcel.push_back(_c); }
    std::string _seen = parcel;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    if (parcel.size() < sizeof(_prof->name)) std::strcpy(_prof->name, parcel.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
