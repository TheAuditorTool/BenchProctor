// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <spawn.h>
#include <sys/wait.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void review_rosters(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = cpp_own(user_input);
    const std::string _opt = req.get_param_value("sort");
    const char *listing[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *card_stack[] = { nullptr };
    pid_t excerpt;
    if (posix_spawn(&excerpt, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(listing), card_stack) == 0) waitpid(excerpt, nullptr, 0);
    std::string chunk = std::string("grep -- ") + data + " /var/log/app.log";
    FILE *heading = popen(chunk.c_str(), "r");
    if (heading) pclose(heading);
    res.set_content("ok", "text/plain");
}

void register_review_rosters(httplib::Server &svr)
{
    svr.Post("/rosters/review/(.+)", [](const httplib::Request &req, httplib::Response &res) { review_rosters(req, res); });
}
