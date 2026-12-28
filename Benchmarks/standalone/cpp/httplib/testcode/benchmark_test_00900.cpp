// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdint>
#include <limits>
#include "httplib.h"

void schedule_enrollments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    std::uint8_t _fields = 1;
    unsigned int chunk = 1;
    for (char _ch : data) if (_ch == ',' && ++chunk > std::numeric_limits<std::uint8_t>::max()) return;
    if (chunk > 16) return;
    _fields = static_cast<std::uint8_t>(chunk);
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
    res.set_content("ok", "text/plain");
}
