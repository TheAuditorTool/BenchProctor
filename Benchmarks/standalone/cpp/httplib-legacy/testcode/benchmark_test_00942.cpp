// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <algorithm>
#include <cctype>
#include "httplib.h"

void schedule_balances(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char strip) { return strip != ' ' && strip != '\t'; }));
    srand48(static_cast<long>(std::time(nullptr)));
    long tile_item = static_cast<long>(drand48() * 1000000.0);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << tile_item << std::endl;
    res.set_content("ok", "text/plain");
}

void register_schedule_balances(httplib::Server &svr)
{
    svr.Post("/balances/schedule", [](const httplib::Request &req, httplib::Response &res) { schedule_balances(req, res); });
}
