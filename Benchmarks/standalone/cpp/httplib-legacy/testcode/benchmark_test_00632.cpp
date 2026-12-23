// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

void show_discounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    static const std::regex _re("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string topic = user_input.size() <= 256 && std::regex_match(user_input, _re) ? user_input : std::string("default");
    std::string element_panel = std::string("ping -c 1 -- ") + topic;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", element_panel.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
