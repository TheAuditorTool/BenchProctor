// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <functional>
#include "httplib.h"

void show_projects(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    auto field = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = field(user_input);
    const std::string _opt = req.get_header_value("X-Client-Id");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "client=" << _opt_copy << '\n';
    } while (0);
    delete[] _opt_copy;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::string row_entry(_p);
    delete[] _p;
    std::cout << row_entry << std::endl;
    res.set_content("ok", "text/plain");
}

void register_show_projects(httplib::Server &svr)
{
    svr.Post("/projects/show", [](const httplib::Request &req, httplib::Response &res) { show_projects(req, res); });
}
