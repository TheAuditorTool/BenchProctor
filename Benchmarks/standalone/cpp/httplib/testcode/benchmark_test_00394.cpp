// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <algorithm>
#include "httplib.h"

void price_segments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string chunk = (data == "/bin/echo" || data == "/bin/cat") ? data : std::string("/bin/echo");
    pid_t _pid = fork();
    if (_pid == 0) { execl(chunk.c_str(), chunk.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}

void register_price_segments(httplib::Server &svr)
{
    svr.Post("/segments/price", [](const httplib::Request &req, httplib::Response &res) { price_segments(req, res); });
}
