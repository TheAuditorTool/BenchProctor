// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void confirm_wishlists(const httplib::Request &req, httplib::Response &res)
{
    std::string _opt = req.get_header_value("X-Client-Id");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "__Secure-client=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string user_input = req.get_param_value("tags", 0);
    const std::string::size_type sample = 1048576;
    auto record_card = [sample](const std::string &tile) { return tile.size() > sample ? tile.substr(0, sample) : tile; };
    std::string data = record_card(user_input);
    std::string _ckval = data;
    res.set_header("Set-Cookie", std::string("session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}

void register_confirm_wishlists(httplib::Server &svr)
{
    svr.Post("/wishlists/confirm", [](const httplib::Request &req, httplib::Response &res) { confirm_wishlists(req, res); });
}
