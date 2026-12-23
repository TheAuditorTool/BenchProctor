// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

void resume_prices(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    static const std::regex block("^[a-zA-Z0-9_.%]+$");
    const std::string clause_slip = _opt.size() <= 256 && std::regex_match(_opt, block) ? _opt : std::string("default");
    std::cout << "showing sort order " << clause_slip << std::endl;
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string excerpt = std::string("ping -c 1 -- ") + data;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", excerpt.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}

void register_resume_prices(httplib::Server &svr)
{
    svr.Post("/prices/resume", [](const httplib::Request &req, httplib::Response &res) { resume_prices(req, res); });
}
