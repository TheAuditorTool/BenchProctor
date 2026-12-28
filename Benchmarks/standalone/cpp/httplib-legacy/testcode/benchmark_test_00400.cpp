// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

static std::string rework_item(const std::string &subject) { std::string::size_type draft_page = subject.find_first_not_of(" \t\r\n"); return draft_page == std::string::npos ? subject : subject.substr(draft_page); }

void summarize_workorders(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = rework_item(user_input);
    std::string quote = data.size() <= 256 && std::regex_match(data, std::regex("^(status|info|list|show)$")) ? data : std::string("status");
    std::string sample = std::string("ping -c 1 -- ") + quote;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", sample.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
