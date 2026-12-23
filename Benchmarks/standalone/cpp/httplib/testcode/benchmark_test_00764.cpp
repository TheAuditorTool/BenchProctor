// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include "httplib.h"

struct DetailRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DetailRostersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string field = "\"value\":\"";
    const std::string::size_type slot_batch = user_input.find(field);
    if (!user_input.empty() && user_input[0] == '{' && slot_batch != std::string::npos) {
        data.clear();
        for (std::string::size_type portion = slot_batch + field.size(); portion < user_input.size() && user_input[portion] != '"'; ++portion) {
            char card = user_input[portion];
            if (card == '\\' && portion + 1 < user_input.size()) {
                card = user_input[++portion];
                card = card == 'n' ? '\n' : card == 't' ? '\t' : card == 'r' ? '\r' : card;
            }
            data.push_back(card);
        }
    }
    static const std::regex _re("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$");
    std::string phrase = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + phrase + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}
