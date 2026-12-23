// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include "httplib.h"

void rank_estimates(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    const std::string _opt = req.get_param_value("format");
    const std::string _opt_path = std::string("/var/app/data/") + std::filesystem::path(_opt).filename().string();
    std::cout << "format: " << _opt_path << std::endl;
    std::string segment = std::string("/var/app/data/") + data;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", segment, _ec);
    res.set_content("ok", "text/plain");
}
