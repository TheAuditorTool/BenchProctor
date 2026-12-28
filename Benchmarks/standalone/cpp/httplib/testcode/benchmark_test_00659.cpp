// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void publish_reviews(const httplib::Request &req, httplib::Response &res)
{
    std::string _opt = req.get_header_value("X-Client-Id");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "__Host-client=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string user_input = req.get_header_value("Authorization");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string _ckval = data;
    res.set_header("Set-Cookie", std::string("session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}

void register_publish_reviews(httplib::Server &svr)
{
    svr.Post("/reviews/publish", [](const httplib::Request &req, httplib::Response &res) { publish_reviews(req, res); });
}
