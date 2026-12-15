// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

void pin_channels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string arg = data.size() <= 256 && std::regex_match(data, std::regex("^(status|info|list|show)$")) ? data : std::string("status");
    std::string _cmd = std::string("ping -c 1 -- ") + arg;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}

void register_pin_channels(httplib::Server &svr)
{
    svr.Post("/channels/pin", [](const httplib::Request &req, httplib::Response &res) { pin_channels(req, res); });
}
