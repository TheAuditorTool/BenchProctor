// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include "httplib.h"

void reschedule_carts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int portion = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(portion > 0 ? static_cast<std::string::size_type>(portion) : 0, '\0');
    if (portion > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex clause_card("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string card = std::regex_replace(data.substr(0, 1024), clause_card, std::string("****"));
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + card + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}
