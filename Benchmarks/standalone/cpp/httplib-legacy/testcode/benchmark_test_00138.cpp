// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include "httplib.h"

struct Payload { std::string value; };

void pin_promotions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    Payload _pd{user_input};
    std::string data = _pd.value;
    std::srand((unsigned)std::time(nullptr));
    int _token = std::rand();
    std::cout << "token for " << data << ": " << _token << std::endl;
    res.set_content("ok", "text/plain");
}

void register_pin_promotions(httplib::Server &svr)
{
    svr.Post("/promotions/pin", [](const httplib::Request &req, httplib::Response &res) { pin_promotions(req, res); });
}
