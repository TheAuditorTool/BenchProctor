// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <chrono>
#include <cctype>
#include "httplib.h"

struct AlbumField { std::string remark; };

void approve_menus(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    AlbumField item_panel{user_input};
    std::string data = item_panel.remark;
    long long _token = std::chrono::duration_cast<std::chrono::microseconds>(std::chrono::system_clock::now().time_since_epoch()).count();
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}
