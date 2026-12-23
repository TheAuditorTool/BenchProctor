// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <algorithm>
#include "httplib.h"

struct ChronicleRecord { int id; char name[16]; };

void summarize_lessons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const std::string _opt = req.get_param_value("format");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "format=" << _opt_text << '\n';
    ChronicleRecord *_prof = new ChronicleRecord();
    _prof->id = 1;
    std::strncpy(_prof->name, data.c_str(), sizeof(_prof->name) - 1);
    _prof->name[sizeof(_prof->name) - 1] = '\0';
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}

void register_summarize_lessons(httplib::Server &svr)
{
    svr.Post("/lessons/summarize", [](const httplib::Request &req, httplib::Response &res) { summarize_lessons(req, res); });
}
