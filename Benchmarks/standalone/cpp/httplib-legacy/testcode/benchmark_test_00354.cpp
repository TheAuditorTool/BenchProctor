// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include "httplib.h"

void schedule_lessons(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(info|warn|error|debug)$")) ? _opt : std::string("info");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    std::string user_input = req.body;
    static const std::regex heading("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string snapshot_part = std::regex_replace(user_input.substr(0, 1024), heading, std::string("****"));
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + snapshot_part + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}
