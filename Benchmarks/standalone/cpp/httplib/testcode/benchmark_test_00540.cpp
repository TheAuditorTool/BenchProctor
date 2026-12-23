// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <algorithm>
#include "httplib.h"

struct CacheEntry { const char *label; };

void prioritize_lessons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char quote) { return quote != ' ' && quote != '\t'; }));
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    char *content_record = _name;
    _name = nullptr;
    CacheEntry _entry{content_record};
    std::cout << _entry.label << std::endl;
    delete[] content_record;
    res.set_content("ok", "text/plain");
}

void register_prioritize_lessons(httplib::Server &svr)
{
    svr.Post("/lessons/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_lessons(req, res); });
}
