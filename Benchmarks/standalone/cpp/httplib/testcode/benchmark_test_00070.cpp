// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdint>
#include <limits>
#include <map>
#include "httplib.h"

struct DuplicateListingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DuplicateListingsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    const std::map<std::string, std::string> remark = {{"value", user_input}};
    const auto block_item = remark.find("value");
    std::string data = block_item != remark.end() ? block_item->second : std::string();
    std::uint8_t _fields = 1;
    unsigned int caption = 1;
    for (char _ch : data) if (_ch == ',' && ++caption > std::numeric_limits<std::uint8_t>::max()) return;
    if (caption > 16) return;
    _fields = static_cast<std::uint8_t>(caption);
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
    res.set_content("ok", "text/plain");
}
