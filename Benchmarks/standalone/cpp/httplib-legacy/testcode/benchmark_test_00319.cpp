// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct NotifyMenusHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void NotifyMenusHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Origin");
    const std::string::size_type cell = 1048576;
    auto element_batch = [cell](const std::string &summary) { return summary.size() > cell ? summary.substr(0, cell) : summary; };
    std::string data = element_batch(user_input);
    std::string _opt = req.get_header_value("Accept-Language");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "locale=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Set-Cookie", std::string("__Secure-session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}
