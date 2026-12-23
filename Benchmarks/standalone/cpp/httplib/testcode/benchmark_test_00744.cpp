// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void extend_transfers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string _ckval = data;
    res.set_header("Set-Cookie", std::string("session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}

void register_extend_transfers(httplib::Server &svr)
{
    svr.Post("/transfers/extend", [](const httplib::Request &req, httplib::Response &res) { extend_transfers(req, res); });
}
