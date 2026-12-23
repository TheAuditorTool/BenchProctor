// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <ctime>
#include <algorithm>
#include <random>
#include <cctype>
#include "httplib.h"

void lock_tickets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    std::string note = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    std::default_random_engine field_column(static_cast<unsigned>(std::time(nullptr)));
    std::shuffle(note.begin(), note.end(), field_column);
    std::string segment = note.substr(0, 10);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << segment << std::endl;
    res.set_content("ok", "text/plain");
}

void register_lock_tickets(httplib::Server &svr)
{
    svr.Post("/tickets/lock", [](const httplib::Request &req, httplib::Response &res) { lock_tickets(req, res); });
}
