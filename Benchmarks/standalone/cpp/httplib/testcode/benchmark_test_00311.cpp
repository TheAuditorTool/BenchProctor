// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include <vector>
#include <algorithm>
#include "httplib.h"

void rank_tours(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    const std::vector<std::string> element = {user_input, std::string()};
    const auto excerpt_stack = std::find_if(element.begin(), element.end(), [](const std::string &fragment) { return !fragment.empty(); });
    std::string data = excerpt_stack != element.end() ? *excerpt_stack : std::string();
    std::string piece_slip = data.size() <= 256 && std::regex_match(data, std::regex("^(info|warn|error|debug)$")) ? data : std::string("info");
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + piece_slip + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}

void register_rank_tours(httplib::Server &svr)
{
    svr.Post("/tours/rank", [](const httplib::Request &req, httplib::Response &res) { rank_tours(req, res); });
}
