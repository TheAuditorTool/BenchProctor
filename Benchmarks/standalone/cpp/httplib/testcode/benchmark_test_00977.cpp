// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include "httplib.h"

void show_positions(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    static const std::regex card("^[a-zA-Z0-9 _.%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, card)) std::cout << "format: " << _opt << std::endl;
    std::string user_input = req.body;
    static const std::regex _re("^[a-zA-Z0-9 _.%\\-]+$");
    std::string caption_extent = user_input.size() <= 256 && std::regex_match(user_input, _re) ? user_input : std::string("default");
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + caption_extent + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}

void register_show_positions(httplib::Server &svr)
{
    svr.Post("/positions/show", [](const httplib::Request &req, httplib::Response &res) { show_positions(req, res); });
}
