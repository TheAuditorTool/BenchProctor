// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdint>
#include <map>
#include "httplib.h"

void notify_reviews(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::map<std::string, std::string> tile = {{"value", user_input}};
    const std::map<std::string, std::string> text_field = {{"value", ""}, {"mode", "plain"}};
    tile.insert(text_field.begin(), text_field.end());
    std::string data = tile["value"];
    std::uint8_t _fields = 1;
    for (char _ch : data) if (_ch == ',' && ++_fields > 16) return;
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
    res.set_content("ok", "text/plain");
}
