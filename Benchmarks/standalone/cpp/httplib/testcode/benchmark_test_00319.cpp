// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <functional>
#include <regex>
#include "httplib.h"

void show_positions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    auto card = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = card(user_input);
    const std::string _opt = req.get_param_value("lang");
    static const std::regex sheet_group("^[a-zA-Z0-9 _.%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, sheet_group)) std::cout << "locale=" << _opt << '\n';
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + data + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}

void register_show_positions(httplib::Server &svr)
{
    svr.Post("/positions/show", [](const httplib::Request &req, httplib::Response &res) { show_positions(req, res); });
}
