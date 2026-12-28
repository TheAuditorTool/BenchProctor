// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

void finalize_prices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::vector<std::string> phrase = {user_input, std::string()};
    const auto memo_entry = std::find_if(phrase.begin(), phrase.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = memo_entry != phrase.end() ? *memo_entry : std::string();
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    do {
        if (std::strchr(_p, ';') != nullptr) break;
        std::cout << _p << std::endl;
    } while (0);
    delete[] _p;
    res.set_content("ok", "text/plain");
}
