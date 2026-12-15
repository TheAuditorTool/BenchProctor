// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

struct ApproveProjectsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ApproveProjectsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string data = !user_input.empty() ? user_input : std::string();
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string arg = data;
    std::string _cmd = std::string("ping -c 1 -- ") + arg;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
