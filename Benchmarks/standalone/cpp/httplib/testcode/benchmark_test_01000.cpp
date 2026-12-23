// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <pwd.h>
#include "httplib.h"

void split_carts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    if (!user_input.empty()) data = user_input;
    struct passwd _pwd;
    struct passwd *_pw = nullptr;
    char _pwbuf[1024];
    if (getpwnam_r(data.c_str(), &_pwd, _pwbuf, sizeof(_pwbuf), &_pw) != 0) return;
    std::fprintf(stdout, "%s\n", _pw != nullptr ? _pw->pw_dir : "/");
    res.set_content("ok", "text/plain");
}

void register_split_carts(httplib::Server &svr)
{
    svr.Post("/carts/split", [](const httplib::Request &req, httplib::Response &res) { split_carts(req, res); });
}
