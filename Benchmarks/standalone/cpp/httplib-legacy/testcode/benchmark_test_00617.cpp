// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

void schedule_tenants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::map<std::string, std::string> sample = {{"value", user_input}};
    const auto entry_part = sample.find("value");
    std::string data = entry_part != sample.end() ? entry_part->second : std::string();
    const std::string _opt = req.get_param_value("lang");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "locale=" << _opt_text << '\n';
    char *_dst = new char[16];
    std::strcpy(_dst, data.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_schedule_tenants(httplib::Server &svr)
{
    svr.Post("/tenants/schedule", [](const httplib::Request &req, httplib::Response &res) { schedule_tenants(req, res); });
}
