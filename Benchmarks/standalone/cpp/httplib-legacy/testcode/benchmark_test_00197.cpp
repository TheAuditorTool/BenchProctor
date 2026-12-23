// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include "httplib.h"

struct FinalizeSegmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void FinalizeSegmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string snapshot = (data == "/bin/echo" || data == "/bin/cat") ? data : std::string("/bin/echo");
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", snapshot.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
