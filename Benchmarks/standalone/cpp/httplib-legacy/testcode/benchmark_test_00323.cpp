// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include "httplib.h"

struct Payload { std::string value; };

void estimate_payments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    Payload _pd{user_input};
    std::string data = _pd.value;
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) _span = sizeof(_buf);
    std::cout.write(_buf, static_cast<std::streamsize>(_span));
    std::cout << std::endl;
    res.set_content("ok", "text/plain");
}

void register_estimate_payments(httplib::Server &svr)
{
    svr.Post("/payments/estimate", [](const httplib::Request &req, httplib::Response &res) { estimate_payments(req, res); });
}
