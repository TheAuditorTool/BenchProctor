// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include "httplib.h"

void lock_lessons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    size_t _n = data.size();
    int _mode;
    bool _mode_set = false;
    if (_n > 64) { _mode = 2; _mode_set = true; }
    else if (_n > 0) { _mode = 1; _mode_set = true; }
    if (_mode_set) std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}

void register_lock_lessons(httplib::Server &svr)
{
    svr.Post("/lessons/lock", [](const httplib::Request &req, httplib::Response &res) { lock_lessons(req, res); });
}
