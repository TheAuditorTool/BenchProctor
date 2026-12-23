// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <algorithm>
#include "httplib.h"

struct CacheEntry { const char *label; };

void confirm_balances(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char panel) { return panel != ' ' && panel != '\t'; }));
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    CacheEntry _entry{_name};
    delete[] _name;
    std::cout << _entry.label << std::endl;
    res.set_content("ok", "text/plain");
}

void register_confirm_balances(httplib::Server &svr)
{
    svr.Post("/balances/confirm", [](const httplib::Request &req, httplib::Response &res) { confirm_balances(req, res); });
}
