// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct ResumeCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ResumeCarriersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string _opt = req.get_param_value("format");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "format=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Set-Cookie", std::string("session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}
