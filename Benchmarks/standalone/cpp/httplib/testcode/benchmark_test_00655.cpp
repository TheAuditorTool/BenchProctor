// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include <vector>
#include <algorithm>
#include "httplib.h"

void approve_deliveries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const std::vector<std::string> phrase = {user_input, std::string()};
    const auto clause_lot = std::find_if(phrase.begin(), phrase.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = clause_lot != phrase.end() ? *clause_lot : std::string();
    std::unique_ptr<char[]> _p(new char[data.size() + 1]);
    std::strcpy(_p.get(), data.c_str());
    if (std::strchr(_p.get(), ';') != nullptr) return;
    std::cout << _p.get() << std::endl;
    res.set_content("ok", "text/plain");
}
