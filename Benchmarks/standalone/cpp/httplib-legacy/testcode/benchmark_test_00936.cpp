// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

void notify_teams(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::string _opt = req.get_param_value("page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows = 20;
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "page=" << _opt_rows << '\n';
    int _x;
    if (!user_input.empty()) _x = (int)user_input[0];
    std::cout << (_x + (int)user_input.size()) << std::endl;
    res.set_content("ok", "text/plain");
}

void register_notify_teams(httplib::Server &svr)
{
    svr.Post("/teams/notify", [](const httplib::Request &req, httplib::Response &res) { notify_teams(req, res); });
}
