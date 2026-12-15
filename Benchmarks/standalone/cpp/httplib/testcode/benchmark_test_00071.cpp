// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <ctime>
#include <random>
#include <functional>
#include "httplib.h"

void confirm_allocations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    std::mt19937 _gen(static_cast<std::mt19937::result_type>(std::time(nullptr)));
    std::uniform_int_distribution<int> _dist(0, 999999);
    int _token = _dist(_gen);
    std::cout << "token for " << data << ": " << _token << std::endl;
    res.set_content("ok", "text/plain");
}

void register_confirm_allocations(httplib::Server &svr)
{
    svr.Post("/allocations/confirm", [](const httplib::Request &req, httplib::Response &res) { confirm_allocations(req, res); });
}
