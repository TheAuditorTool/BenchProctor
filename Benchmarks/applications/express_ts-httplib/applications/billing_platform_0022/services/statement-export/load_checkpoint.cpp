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

void load_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_param_value("id");
    const std::vector<std::string> _candidates = {memo, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string remittance = _kept != _candidates.end() ? *_kept : std::string();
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
