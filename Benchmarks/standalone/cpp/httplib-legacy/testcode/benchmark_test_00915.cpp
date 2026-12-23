// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include "httplib.h"

void assign_shifts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int caption = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(caption > 0 ? static_cast<std::string::size_type>(caption) : 0, '\0');
    if (caption > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex _re("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$");
    std::string field_stack = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + field_stack + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}
