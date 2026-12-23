// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

void price_reservations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const std::vector<std::string> memo = {user_input, std::string()};
    const auto title_sheet = std::find_if(memo.begin(), memo.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = title_sheet != memo.end() ? *title_sheet : std::string();
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    if (std::strchr(_p, ';') != nullptr) return;
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
