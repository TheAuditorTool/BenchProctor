// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdint>
#include <limits>
#include "httplib.h"

void reassign_surveys(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    std::uint8_t _fields = 1;
    unsigned int _wide = 1;
    for (char _ch : data) if (_ch == ',' && ++_wide > std::numeric_limits<std::uint8_t>::max()) return;
    if (_wide > 16) return;
    _fields = static_cast<std::uint8_t>(_wide);
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
    res.set_content("ok", "text/plain");
}
