// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include "httplib.h"

void reserve_itineraries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string data;
    for (std::string::size_type card = 0; card < user_input.size(); ++card) {
        if (user_input[card] == '%' && card + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(card + 1, 2).c_str(), nullptr, 16));
            card += 2;
        } else { data.push_back(user_input[card]); }
    }
    static const std::regex column_extent("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string extent_unit = std::regex_replace(data.substr(0, 1024), column_extent, std::string("****"));
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + extent_unit + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}
