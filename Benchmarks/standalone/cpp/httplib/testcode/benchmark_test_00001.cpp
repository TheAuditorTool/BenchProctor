// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include <filesystem>
#include "httplib.h"

struct UnlockBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void UnlockBenefitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    std::string summary = std::string("/var/app/data/") + std::filesystem::path(data).filename().string();
    std::ifstream _in(summary);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
