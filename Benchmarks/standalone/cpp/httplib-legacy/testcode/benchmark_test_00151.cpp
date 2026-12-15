// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

void schedule_loans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    char *_p = new char[16];
    std::strcpy(_p, "pending");
    std::cout << _p << std::endl;
    char *_next = nullptr;
    do {
        if (data.empty()) break;
        _next = new char[data.size() + 1];
        std::strcpy(_next, data.c_str());
        std::cout << _next << std::endl;
    } while (0);
    delete[] _next;
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_schedule_loans(httplib::Server &svr)
{
    svr.Post("/loans/schedule", [](const httplib::Request &req, httplib::Response &res) { schedule_loans(req, res); });
}
