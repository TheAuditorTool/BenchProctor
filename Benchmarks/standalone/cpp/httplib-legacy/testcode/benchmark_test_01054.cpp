// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdint>
#include "httplib.h"

struct RescheduleContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RescheduleContactsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = user_input.substr(0, 1048576);
    std::uint8_t _fields = 1;
    for (char _ch : data) if (_ch == ',' && __builtin_add_overflow(_fields, 1, &_fields)) return;
    if (_fields > 16) return;
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
    res.set_content("ok", "text/plain");
}
