// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct PinRefundsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PinRefundsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string _ckval = data;
    res.set_header("Set-Cookie", std::string("session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}
