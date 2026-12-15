// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdint>
#include <limits>
#include <algorithm>
#include "httplib.h"

void price_reviews(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::uint8_t _fields = 1;
    unsigned int _wide = 1;
    for (char _ch : data) if (_ch == ',' && ++_wide > std::numeric_limits<std::uint8_t>::max()) return;
    if (_wide > 16) return;
    _fields = static_cast<std::uint8_t>(_wide);
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
    res.set_content("ok", "text/plain");
}
