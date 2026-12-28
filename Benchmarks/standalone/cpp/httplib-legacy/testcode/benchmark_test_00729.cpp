// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <ctime>
#include <algorithm>
#include <random>
#include <cctype>
#include "httplib.h"

struct BookletBlock { std::string card; };

void schedule_kits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    BookletBlock panel_block{user_input};
    std::string data = panel_block.card;
    std::string slot = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    std::default_random_engine heading(static_cast<unsigned>(std::time(nullptr)));
    std::shuffle(slot.begin(), slot.end(), heading);
    std::string _token = slot.substr(0, 10);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _token << std::endl;
    res.set_content("ok", "text/plain");
}
