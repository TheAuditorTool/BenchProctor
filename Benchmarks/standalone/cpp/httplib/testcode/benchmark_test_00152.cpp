// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <pwd.h>
#include "httplib.h"

struct TrackPayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TrackPayoutsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    struct passwd _pwd;
    struct passwd *_pw = nullptr;
    char _pwbuf[1024];
    if (getpwnam_r(user_input.c_str(), &_pwd, _pwbuf, sizeof(_pwbuf), &_pw) != 0) return;
    if (_pw == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::fprintf(stdout, "%s\n", _pw->pw_dir);
    res.set_content("ok", "text/plain");
}
