// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void duplicate_pledges(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::string::size_type _trim_end = user_input.size();
    while (_trim_end > 0 && (user_input[_trim_end - 1] == ' ' || user_input[_trim_end - 1] == '\t')) --_trim_end;
    std::string data = user_input.substr(0, _trim_end);
    std::string _ckval = data;
    res.set_header("Set-Cookie", std::string("__Host-session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}

void register_duplicate_pledges(httplib::Server &svr)
{
    svr.Post("/pledges/duplicate", [](const httplib::Request &req, httplib::Response &res) { duplicate_pledges(req, res); });
}
