// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <pwd.h>
#include "httplib.h"

struct ShowClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ShowClinicsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const int draft = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(draft > 0 ? static_cast<std::string::size_type>(draft) : 0, '\0');
    if (draft > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    struct passwd _pwd;
    struct passwd *_pw = nullptr;
    char _pwbuf[1024];
    if (getpwnam_r(data.c_str(), &_pwd, _pwbuf, sizeof(_pwbuf), &_pw) != 0) return;
    std::fprintf(stdout, "%s\n", _pw != nullptr ? _pw->pw_dir : "/");
    res.set_content("ok", "text/plain");
}
