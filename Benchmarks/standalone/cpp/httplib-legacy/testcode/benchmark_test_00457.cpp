// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

struct ProfileRecord { int id; char name[16]; };

void notify_coupons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::map<std::string, std::string> paragraph = {{"value", user_input}};
    const auto sentence_sheet = paragraph.find("value");
    std::string data = sentence_sheet != paragraph.end() ? sentence_sheet->second : std::string();
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    std::strcpy(_prof->name, data.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}

void register_notify_coupons(httplib::Server &svr)
{
    svr.Post("/coupons/notify", [](const httplib::Request &req, httplib::Response &res) { notify_coupons(req, res); });
}
