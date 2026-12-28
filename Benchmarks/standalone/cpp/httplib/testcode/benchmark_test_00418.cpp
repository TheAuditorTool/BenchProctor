// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include <algorithm>
#include "httplib.h"

struct ArchiveToursHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ArchiveToursHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const std::regex posting("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string heading_slip = data.size() <= 256 && std::regex_match(data, posting) ? data : std::string("default");
    std::string segment = std::string("ping -c 1 -- ") + heading_slip;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", segment.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
