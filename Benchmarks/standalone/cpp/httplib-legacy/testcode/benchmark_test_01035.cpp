// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include "httplib.h"

static std::string assemble_block(const std::string &topic) { std::string::size_type text_block = topic.find_first_not_of(" \t\r\n"); return text_block == std::string::npos ? topic : topic.substr(text_block); }

void publish_projects(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = assemble_block(user_input);
    std::string quote = std::string("ping -c 1 -- ") + data;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", quote.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}

void register_publish_projects(httplib::Server &svr)
{
    svr.Post("/projects/publish", [](const httplib::Request &req, httplib::Response &res) { publish_projects(req, res); });
}
