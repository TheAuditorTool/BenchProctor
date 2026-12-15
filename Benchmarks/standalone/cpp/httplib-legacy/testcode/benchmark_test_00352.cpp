// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include "httplib.h"

void reserve_transfers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(user_input.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::cout.write(_buf, static_cast<std::streamsize>(_span));
    std::cout << std::endl;
    res.set_content("ok", "text/plain");
}

void register_reserve_transfers(httplib::Server &svr)
{
    svr.Post("/transfers/reserve", [](const httplib::Request &req, httplib::Response &res) { reserve_transfers(req, res); });
}
