// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include "httplib.h"

void notify_visits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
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

void register_notify_visits(httplib::Server &svr)
{
    svr.Post("/visits/notify", [](const httplib::Request &req, httplib::Response &res) { notify_visits(req, res); });
}
