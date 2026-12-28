// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdint>
#include <stdexcept>
#include "httplib.h"

void prioritize_jobs(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    std::uint8_t _fields = 1;
    for (char _ch : data) if (_ch == ',') ++_fields;
    if (_fields > 16) return;
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
    res.set_content("ok", "text/plain");
}
