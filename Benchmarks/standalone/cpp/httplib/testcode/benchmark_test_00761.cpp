// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdint>
#include <vector>
#include <algorithm>
#include "httplib.h"

struct PrioritizeSubscriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PrioritizeSubscriptionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const std::vector<std::string> remark = {user_input, std::string()};
    const auto draft_item = std::find_if(remark.begin(), remark.end(), [](const std::string &slot) { return !slot.empty(); });
    std::string data = draft_item != remark.end() ? *draft_item : std::string();
    std::uint8_t _fields = 1;
    for (char _ch : data) if (_ch == ',' && __builtin_add_overflow(_fields, 1, &_fields)) return;
    if (_fields > 16) return;
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
    res.set_content("ok", "text/plain");
}
