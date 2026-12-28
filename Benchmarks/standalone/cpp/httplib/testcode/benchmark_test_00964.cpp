// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include "httplib.h"

void split_reservations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const std::vector<std::string> portion = {user_input, std::string()};
    const auto block_record = std::find_if(portion.begin(), portion.end(), [](const std::string &subject) { return !subject.empty(); });
    std::string data = block_record != portion.end() ? *block_record : std::string();
    const std::string _opt = req.get_param_value("view");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), data.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}
