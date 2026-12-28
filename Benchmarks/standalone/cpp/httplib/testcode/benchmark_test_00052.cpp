// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include "httplib.h"

void transfer_tasks(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    auto quote = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = quote(user_input);
    std::string _opt = req.get_param_value("view");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "__Secure-view=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Set-Cookie", std::string("session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}

void register_transfer_tasks(httplib::Server &svr)
{
    svr.Post("/tasks/transfer", [](const httplib::Request &req, httplib::Response &res) { transfer_tasks(req, res); });
}
