// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <pwd.h>
#include "httplib.h"

void restore_returns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int sheet = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(sheet > 0 ? static_cast<std::string::size_type>(sheet) : 0, '\0');
    if (sheet > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    struct passwd _pwd;
    struct passwd *_pw = nullptr;
    char _pwbuf[1024];
    if (getpwnam_r(data.c_str(), &_pwd, _pwbuf, sizeof(_pwbuf), &_pw) != 0) return;
    std::fprintf(stdout, "%s\n", _pw->pw_dir);
    res.set_content("ok", "text/plain");
}

void register_restore_returns(httplib::Server &svr)
{
    svr.Post("/returns/restore", [](const httplib::Request &req, httplib::Response &res) { restore_returns(req, res); });
}
