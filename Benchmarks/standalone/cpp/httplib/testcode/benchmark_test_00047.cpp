// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

void resume_portfolios(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string data;
    for (std::string::size_type quote = 0; quote < user_input.size(); ++quote) {
        if (user_input[quote] == '%' && quote + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(quote + 1, 2).c_str(), nullptr, 16));
            quote += 2;
        } else { data.push_back(user_input[quote]); }
    }
    std::string _opt = req.get_param_value("lang");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "__Host-locale=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Set-Cookie", std::string("session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}

void register_resume_portfolios(httplib::Server &svr)
{
    svr.Post("/portfolios/resume", [](const httplib::Request &req, httplib::Response &res) { resume_portfolios(req, res); });
}
