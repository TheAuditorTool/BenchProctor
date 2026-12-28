// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <ctime>
#include <functional>
#include <cctype>
#include "httplib.h"

void rank_forecasts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    auto row = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = row(user_input);
    srand48(static_cast<long>(std::time(nullptr)));
    long _token = lrand48();
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}

void register_rank_forecasts(httplib::Server &svr)
{
    svr.Post("/forecasts/rank", [](const httplib::Request &req, httplib::Response &res) { rank_forecasts(req, res); });
}
