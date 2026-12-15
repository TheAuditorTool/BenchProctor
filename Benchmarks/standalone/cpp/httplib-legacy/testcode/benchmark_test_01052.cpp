// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include "httplib.h"

void publish_categories(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    std::string _cmd = std::string("ping -c 1 -- ") + data;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}

void register_publish_categories(httplib::Server &svr)
{
    svr.Post("/categories/publish", [](const httplib::Request &req, httplib::Response &res) { publish_categories(req, res); });
}
