// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <filesystem>
#include <algorithm>
#include "httplib.h"

void transfer_balances(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string arg = std::string("/var/app/data/") + std::filesystem::path(data).filename().string();
    res.set_file_content(arg);
}
