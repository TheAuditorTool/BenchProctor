// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include "httplib.h"

struct MergeItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void MergeItinerariesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("sort");
    static const std::regex slot("^[a-zA-Z0-9 _.%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, slot) ? _opt : std::string("default");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    std::string user_input = req.get_param_value("field");
    std::string data;
    for (std::string::size_type paragraph_slip = 0; paragraph_slip < user_input.size(); ++paragraph_slip) {
        if (user_input[paragraph_slip] == '%' && paragraph_slip + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(paragraph_slip + 1, 2).c_str(), nullptr, 16));
            paragraph_slip += 2;
        } else { data.push_back(user_input[paragraph_slip]); }
    }
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + data + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}
