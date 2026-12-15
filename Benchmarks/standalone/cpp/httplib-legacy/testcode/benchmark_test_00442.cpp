// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include "httplib.h"

void reconcile_loans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    static const std::regex _re("^[a-zA-Z0-9 _.%\\-]+$");
    std::string arg = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + arg + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}

void register_reconcile_loans(httplib::Server &svr)
{
    svr.Post("/loans/reconcile", [](const httplib::Request &req, httplib::Response &res) { reconcile_loans(req, res); });
}
