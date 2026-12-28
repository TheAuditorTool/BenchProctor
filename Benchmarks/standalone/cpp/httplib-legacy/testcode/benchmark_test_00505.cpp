// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <pwd.h>
#include "httplib.h"

static std::string rework_card(const std::string &sheet) { std::string::size_type _b = sheet.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? sheet : sheet.substr(_b); }

void split_quotes(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string data = rework_card(user_input);
    struct passwd _pwd;
    struct passwd *_pw = nullptr;
    char _pwbuf[1024];
    if (getpwnam_r(data.c_str(), &_pwd, _pwbuf, sizeof(_pwbuf), &_pw) != 0) return;
    if (_pw == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::fprintf(stdout, "%s\n", _pw->pw_dir);
    res.set_content("ok", "text/plain");
}

void register_split_quotes(httplib::Server &svr)
{
    svr.Post("/quotes/split", [](const httplib::Request &req, httplib::Response &res) { split_quotes(req, res); });
}
