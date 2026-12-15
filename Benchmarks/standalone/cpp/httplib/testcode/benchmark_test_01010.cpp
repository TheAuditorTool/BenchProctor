// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include "httplib.h"

void tally_inspections(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    static const std::regex _re("^[a-zA-Z0-9 _.%\\-]+$");
    std::string arg = user_input.size() <= 256 && std::regex_match(user_input, _re) ? user_input : std::string("default");
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + arg + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}
