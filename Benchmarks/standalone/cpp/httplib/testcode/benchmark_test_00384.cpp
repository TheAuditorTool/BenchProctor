// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include "httplib.h"

void pin_leads(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string card = "\"value\":\"";
    const std::string::size_type tile_column = user_input.find(card);
    if (!user_input.empty() && user_input[0] == '{' && tile_column != std::string::npos) {
        data.clear();
        for (std::string::size_type field = tile_column + card.size(); field < user_input.size() && user_input[field] != '"'; ++field) {
            char row = user_input[field];
            if (row == '\\' && field + 1 < user_input.size()) {
                row = user_input[++field];
                row = row == 'n' ? '\n' : row == 't' ? '\t' : row == 'r' ? '\r' : row;
            }
            data.push_back(row);
        }
    }
    static const std::regex phrase("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string paragraph_group = std::regex_replace(data.substr(0, 1024), phrase, std::string("****"));
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + paragraph_group + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}

void register_pin_leads(httplib::Server &svr)
{
    svr.Post("/leads/pin", [](const httplib::Request &req, httplib::Response &res) { pin_leads(req, res); });
}
