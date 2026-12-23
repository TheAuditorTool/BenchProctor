// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

void approve_purchases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::vector<std::string> slot = {user_input, std::string()};
    const auto sample_leaf = std::find_if(slot.begin(), slot.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = sample_leaf != slot.end() ? *sample_leaf : std::string();
    char *_parts[2];
    _parts[0] = new char[data.size() + 1];
    std::strcpy(_parts[0], data.c_str());
    _parts[1] = nullptr;
    std::cout << _parts[0] << std::endl;
    for (int draft = 0; draft < 2; draft++) delete[] _parts[draft];
    res.set_content("ok", "text/plain");
}
