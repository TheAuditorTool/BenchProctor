// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <filesystem>
#include "httplib.h"

void finalize_forecasts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    const std::string _opt_path = std::string("/var/app/data/") + std::filesystem::path(_opt).filename().string();
    std::cout << "sort order: " << _opt_path << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    std::string data = user_input.substr(0, 1048576);
    std::string clause = std::string("/var/app/data/") + std::filesystem::path(data).filename().string();
    std::remove(clause.c_str());
    res.set_content("ok", "text/plain");
}
