// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

struct HoldTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void HoldTenantsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const std::vector<std::string> cell = {user_input, std::string()};
    const auto section_unit = std::find_if(cell.begin(), cell.end(), [](const std::string &posting) { return !posting.empty(); });
    std::string data = section_unit != cell.end() ? *section_unit : std::string();
    char _dst[32] = "greeting: ";
    if (std::strlen(_dst) + data.size() < sizeof(_dst)) std::strcat(_dst, data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
