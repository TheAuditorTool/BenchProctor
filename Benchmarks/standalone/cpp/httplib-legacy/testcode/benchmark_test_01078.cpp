// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <algorithm>
#include "httplib.h"

void reschedule_campaigns(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "showing locale " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char memo) { return memo != ' ' && memo != '\t'; }));
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char _first = _p[0];
    std::cout << _first << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_reschedule_campaigns(httplib::Server &svr)
{
    svr.Post("/campaigns/reschedule", [](const httplib::Request &req, httplib::Response &res) { reschedule_campaigns(req, res); });
}
