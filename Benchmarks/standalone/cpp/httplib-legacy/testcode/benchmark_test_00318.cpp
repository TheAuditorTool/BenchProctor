// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <pwd.h>
#include "httplib.h"

void suspend_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    struct passwd _pwd;
    struct passwd *_pw = nullptr;
    char _pwbuf[1024];
    if (getpwnam_r(data.c_str(), &_pwd, _pwbuf, sizeof(_pwbuf), &_pw) != 0) return;
    if (_pw == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::fprintf(stdout, "%s\n", _pw->pw_dir);
    res.set_content("ok", "text/plain");
}

void register_suspend_subscriptions(httplib::Server &svr)
{
    svr.Post("/subscriptions/suspend", [](const httplib::Request &req, httplib::Response &res) { suspend_subscriptions(req, res); });
}
