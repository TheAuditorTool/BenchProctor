// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

void restore_suppliers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::vector<std::string> tile = {user_input, std::string()};
    const auto content_record = std::find_if(tile.begin(), tile.end(), [](const std::string &part) { return !part.empty(); });
    std::string data = content_record != tile.end() ? *content_record : std::string();
    const std::string _opt = req.get_param_value("view");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "view=" << _opt_text.data() << '\n';
    char _dst[16];
    std::strcpy(_dst, data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
