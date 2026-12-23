// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include "httplib.h"

struct ShowDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ShowDepositsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string strip = (user_input == "/bin/echo" || user_input == "/bin/cat") ? user_input : std::string("/bin/echo");
    pid_t _pid = fork();
    if (_pid == 0) { execl(strip.c_str(), strip.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
