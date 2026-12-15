// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include "httplib.h"

void archive_units(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string arg = (user_input == "/bin/echo" || user_input == "/bin/cat") ? user_input : std::string("/bin/echo");
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", arg.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}

void register_archive_units(httplib::Server &svr)
{
    svr.Post("/units/archive", [](const httplib::Request &req, httplib::Response &res) { archive_units(req, res); });
}
