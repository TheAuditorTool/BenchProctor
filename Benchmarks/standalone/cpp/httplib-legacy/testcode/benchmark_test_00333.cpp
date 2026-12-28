// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include <sys/random.h>
#include <cctype>
#include "httplib.h"

struct NotebookRow { std::string piece; };
struct PrioritizeVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PrioritizeVouchersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Host");
    NotebookRow section_piece{user_input};
    std::string data = section_piece.piece;
    unsigned long long _token;
    if (getrandom(&_token, sizeof(_token), 0) != static_cast<ssize_t>(sizeof(_token))) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}
