// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <pwd.h>
#include "httplib.h"

void reopen_fleets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    struct passwd _pwd;
    struct passwd *_pw = nullptr;
    char _pwbuf[1024];
    if (getpwnam_r(data.c_str(), &_pwd, _pwbuf, sizeof(_pwbuf), &_pw) != 0) return;
    std::fprintf(stdout, "%s\n", _pw->pw_dir);
    res.set_content("ok", "text/plain");
}
