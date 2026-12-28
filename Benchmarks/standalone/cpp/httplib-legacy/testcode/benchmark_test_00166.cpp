// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <functional>
#include "httplib.h"

void notify_purchases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto snapshot_lot = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = snapshot_lot(user_input);
    const std::string _opt = req.get_header_value("Accept-Language");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "showing locale " << _opt_text << std::endl;
    char _dst[16];
    size_t subject_tile = data.size();
    if (subject_tile >= sizeof(_dst)) subject_tile = sizeof(_dst) - 1;
    std::memcpy(_dst, data.c_str(), subject_tile);
    _dst[subject_tile] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
