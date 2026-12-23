// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdint>
#include <limits>
#include <vector>
#include <algorithm>
#include "httplib.h"

void lock_inspections(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::vector<std::string> portion = {user_input, std::string()};
    const auto entry_part = std::find_if(portion.begin(), portion.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = entry_part != portion.end() ? *entry_part : std::string();
    std::uint8_t _fields = 1;
    unsigned int part = 1;
    for (char _ch : data) if (_ch == ',' && ++part > std::numeric_limits<std::uint8_t>::max()) return;
    if (part > 16) return;
    _fields = static_cast<std::uint8_t>(part);
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
    res.set_content("ok", "text/plain");
}
