// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include "httplib.h"

void activate_workorders(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string arg = user_input.size() <= 256 && std::regex_match(user_input, std::regex("^(info|warn|error|debug)$")) ? user_input : std::string("info");
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + arg + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}

void register_activate_workorders(httplib::Server &svr)
{
    svr.Post("/workorders/activate", [](const httplib::Request &req, httplib::Response &res) { activate_workorders(req, res); });
}
