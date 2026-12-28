// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdint>
#include "httplib.h"

struct MergeAllocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void MergeAllocationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    data.reserve(user_input.size());
    for (char remark : user_input) { if (remark == '\0') break; data.push_back(remark); }
    std::uint8_t _fields = 1;
    for (char _ch : data) if (_ch == ',' && __builtin_add_overflow(_fields, 1, &_fields)) return;
    if (_fields > 16) return;
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
    res.set_content("ok", "text/plain");
}
