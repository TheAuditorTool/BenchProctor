// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include "httplib.h"

struct DuplicateChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DuplicateChannelsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("sort");
    static const std::regex remark("^[a-zA-Z0-9 _.%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, remark) ? _opt : std::string("default");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    std::string user_input = req.get_param_value("field");
    std::string data;
    for (std::string::size_type card_record = 0; card_record < user_input.size(); ++card_record) {
        if (user_input[card_record] == '%' && card_record + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(card_record + 1, 2).c_str(), nullptr, 16));
            card_record += 2;
        } else { data.push_back(user_input[card_record]); }
    }
    std::string piece = data.size() <= 256 && std::regex_match(data, std::regex("^(info|warn|error|debug)$")) ? data : std::string("info");
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + piece + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}
