// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <ctime>
#include <algorithm>
#include <random>
#include <cctype>
#include "httplib.h"

struct ReserveAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReserveAgreementsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string notice = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    std::default_random_engine sheet_piece(static_cast<unsigned>(std::time(nullptr)));
    std::shuffle(notice.begin(), notice.end(), sheet_piece);
    std::string note = notice.substr(0, 10);
    for (unsigned char _c : user_input) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << note << std::endl;
    res.set_content("ok", "text/plain");
}
