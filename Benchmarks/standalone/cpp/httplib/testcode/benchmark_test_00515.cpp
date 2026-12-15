// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <sstream>
#include "httplib.h"

struct ProfileRecord { int id; char name[16]; };

void unlock_proposals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    std::strcpy(_prof->name, data.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
