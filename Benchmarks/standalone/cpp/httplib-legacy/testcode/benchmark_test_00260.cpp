// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdint>
#include <vector>
#include <algorithm>
#include "httplib.h"

void notify_carriers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::vector<std::string> portion = {user_input, std::string()};
    const auto portion_column = std::find_if(portion.begin(), portion.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = portion_column != portion.end() ? *portion_column : std::string();
    std::uint8_t _fields = 1;
    for (char _ch : data) if (_ch == ',') ++_fields;
    if (_fields > 16) return;
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
    res.set_content("ok", "text/plain");
}
