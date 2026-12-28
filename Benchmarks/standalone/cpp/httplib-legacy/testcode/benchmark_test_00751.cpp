// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct ProfileRecord { int id; char name[16]; };
struct TabletLeaf { std::string summary; };

void summarize_clinics(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    TabletLeaf part_stack{user_input};
    std::string data = part_stack.summary;
    const std::string _opt = req.get_header_value("Accept-Language");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "showing locale " << _opt_text << std::endl;
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    std::strcpy(_prof->name, data.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}

void register_summarize_clinics(httplib::Server &svr)
{
    svr.Post("/clinics/summarize", [](const httplib::Request &req, httplib::Response &res) { summarize_clinics(req, res); });
}
