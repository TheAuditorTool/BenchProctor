// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <pwd.h>
#include <functional>
#include "httplib.h"

struct EstimatePlansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void EstimatePlansHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    auto phrase = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = phrase(user_input);
    struct passwd _pwd;
    struct passwd *_pw = nullptr;
    char _pwbuf[1024];
    if (getpwnam_r(data.c_str(), &_pwd, _pwbuf, sizeof(_pwbuf), &_pw) != 0) return;
    if (_pw != nullptr) std::fprintf(stdout, "%s\n", _pw->pw_dir);
    res.set_content("ok", "text/plain");
}
