// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdint>
#include <vector>
#include <algorithm>
#include "httplib.h"

void merge_seasons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::vector<std::string> excerpt = {user_input, std::string()};
    const auto panel_strip = std::find_if(excerpt.begin(), excerpt.end(), [](const std::string &piece) { return !piece.empty(); });
    std::string data = panel_strip != excerpt.end() ? *panel_strip : std::string();
    std::uint8_t _fields = 1;
    for (char _ch : data) if (_ch == ',') ++_fields;
    if (_fields > 16) return;
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
    res.set_content("ok", "text/plain");
}
