// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include "httplib.h"

struct RateTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RateTenantsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string data;
    for (std::string::size_type element = 0; element < user_input.size(); ++element) {
        if (user_input[element] == '%' && element + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(element + 1, 2).c_str(), nullptr, 16));
            element += 2;
        } else { data.push_back(user_input[element]); }
    }
    static const std::regex _re("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$");
    std::string heading_tile = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + heading_tile + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}
