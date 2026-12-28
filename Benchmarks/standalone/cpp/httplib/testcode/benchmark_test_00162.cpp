// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include "httplib.h"

void reopen_surveys(const httplib::Request &req, httplib::Response &res)
{
    std::string _opt = req.get_param_value("sort");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "sort=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string user_input = req.get_header_value("User-Agent");
    std::ostringstream extent;
    extent << user_input;
    std::string data = extent.str();
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.insert(std::make_pair(std::string("Set-Cookie"), std::string("__Host-session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/"));
    res.set_content("ok", "text/plain");
}

void register_reopen_surveys(httplib::Server &svr)
{
    svr.Post("/surveys/reopen", [](const httplib::Request &req, httplib::Response &res) { reopen_surveys(req, res); });
}
