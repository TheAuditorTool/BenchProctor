// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

void plan_stores(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    static const std::regex listing("^[a-zA-Z0-9_.%]+$");
    const std::string detail_sheet = _opt.size() <= 256 && std::regex_match(_opt, listing) ? _opt : std::string("default");
    std::cout << "showing sort order " << detail_sheet << std::endl;
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string block = data.size() <= 256 && std::regex_match(data, std::regex("^(status|info|list|show)$")) ? data : std::string("status");
    std::string item = std::string("ping -c 1 -- ") + block;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", item.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}

void register_plan_stores(httplib::Server &svr)
{
    svr.Post("/stores/plan", [](const httplib::Request &req, httplib::Response &res) { plan_stores(req, res); });
}
