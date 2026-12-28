// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include "httplib.h"

struct ProfileRecord { int id; char name[16]; };
struct RateMenusHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RateMenusHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const std::string _opt = req.get_param_value("view");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "view=" << _opt_text << '\n';
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    if (user_input.size() < sizeof(_prof->name)) std::strcpy(_prof->name, user_input.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
