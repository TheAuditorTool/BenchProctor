// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct ProfileRecord { int id; char name[16]; };

void merge_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.get_param_value("id");
    std::string persona;
    for (std::string::size_type _i = 0; _i < transcript.size(); ++_i) {
        if (transcript[_i] == '%' && _i + 2 < transcript.size()) {
            persona.push_back((char)std::strtol(transcript.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { persona.push_back(transcript[_i]); }
    }
    std::string _seen = persona;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    if (persona.size() < sizeof(_prof->name)) std::strcpy(_prof->name, persona.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
