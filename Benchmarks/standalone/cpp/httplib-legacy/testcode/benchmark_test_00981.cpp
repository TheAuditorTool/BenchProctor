// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdint>
#include <map>
#include "httplib.h"

void approve_shifts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::map<std::string, std::string> page = {{"value", user_input}};
    const std::map<std::string, std::string> snapshot_lot = {{"value", ""}, {"mode", "plain"}};
    page.insert(snapshot_lot.begin(), snapshot_lot.end());
    std::string data = page["value"];
    std::uint8_t _fields = 1;
    for (char _ch : data) if (_ch == ',') ++_fields;
    if (_fields > 16) return;
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
    res.set_content("ok", "text/plain");
}
