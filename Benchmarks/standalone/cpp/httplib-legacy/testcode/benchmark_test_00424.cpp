// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include "httplib.h"

void finalize_tasks(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int piece = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(piece > 0 ? static_cast<std::string::size_type>(piece) : 0, '\0');
    if (piece > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string piece_extent = data.size() <= 256 && std::regex_match(data, std::regex("^(info|warn|error|debug)$")) ? data : std::string("info");
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + piece_extent + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}
