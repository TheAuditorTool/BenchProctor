// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

void plan_channels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string data;
    for (std::string::size_type segment = 0; segment < user_input.size(); ++segment) {
        if (user_input[segment] == '%' && segment + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(segment + 1, 2).c_str(), nullptr, 16));
            segment += 2;
        } else { data.push_back(user_input[segment]); }
    }
    std::string _opt = req.get_param_value("view");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "view=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Set-Cookie", std::string("session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}

void register_plan_channels(httplib::Server &svr)
{
    svr.Post("/channels/plan", [](const httplib::Request &req, httplib::Response &res) { plan_channels(req, res); });
}
