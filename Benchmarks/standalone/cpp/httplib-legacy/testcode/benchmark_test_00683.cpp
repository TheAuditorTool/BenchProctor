// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

struct ProfileRecord { int id; char name[16]; };
struct ClosePayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ClosePayoutsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    const std::map<std::string, std::string> summary = {{"value", user_input}};
    const auto remark_strip = summary.find("value");
    std::string data = remark_strip != summary.end() ? remark_strip->second : std::string();
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    std::strncpy(_prof->name, data.c_str(), sizeof(_prof->name) - 1);
    _prof->name[sizeof(_prof->name) - 1] = '\0';
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
