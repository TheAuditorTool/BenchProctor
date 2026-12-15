// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include "httplib.h"

void assign_projects(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string _cmd = std::string("ping -c 1 -- ") + user_input;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
