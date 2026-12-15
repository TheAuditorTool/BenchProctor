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

void enrich_invoice(const httplib::Request &req, httplib::Response &res)
{
    std::string footnote = req.get_param_value("id");
    std::string remittance;
    for (std::string::size_type _i = 0; _i < footnote.size(); ++_i) {
        if (footnote[_i] == '%' && _i + 2 < footnote.size()) {
            remittance.push_back((char)std::strtol(footnote.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { remittance.push_back(footnote[_i]); }
    }
    std::string _seen = remittance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    std::strncpy(_prof->name, remittance.c_str(), sizeof(_prof->name) - 1);
    _prof->name[sizeof(_prof->name) - 1] = '\0';
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
