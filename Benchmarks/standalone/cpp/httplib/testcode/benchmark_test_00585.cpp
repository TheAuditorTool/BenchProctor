// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void duplicate_clinics(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string::size_type extent = user_input.size();
    while (extent > 0 && (user_input[extent - 1] == ' ' || user_input[extent - 1] == '\t')) --extent;
    std::string data = user_input.substr(0, extent);
    std::string _opt = req.get_param_value("view");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "view=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.insert(std::make_pair(std::string("Set-Cookie"), std::string("session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/"));
    res.set_content("ok", "text/plain");
}

void register_duplicate_clinics(httplib::Server &svr)
{
    svr.Post("/clinics/duplicate", [](const httplib::Request &req, httplib::Response &res) { duplicate_clinics(req, res); });
}
