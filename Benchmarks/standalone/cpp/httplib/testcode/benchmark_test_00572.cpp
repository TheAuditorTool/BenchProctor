// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <pwd.h>
#include "httplib.h"

void reconcile_refunds(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    struct passwd _pwd;
    struct passwd *_pw = nullptr;
    char _pwbuf[1024];
    if (getpwnam_r(data.c_str(), &_pwd, _pwbuf, sizeof(_pwbuf), &_pw) != 0) return;
    std::fprintf(stdout, "%s\n", _pw != nullptr ? _pw->pw_dir : "/");
    res.set_content("ok", "text/plain");
}

void register_reconcile_refunds(httplib::Server &svr)
{
    svr.Post("/refunds/reconcile", [](const httplib::Request &req, httplib::Response &res) { reconcile_refunds(req, res); });
}
