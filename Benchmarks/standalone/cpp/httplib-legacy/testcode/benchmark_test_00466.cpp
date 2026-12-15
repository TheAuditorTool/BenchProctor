// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct ProfileRecord { int id; char name[16]; };

void prioritize_stores(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    std::strcpy(_prof->name, user_input.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
