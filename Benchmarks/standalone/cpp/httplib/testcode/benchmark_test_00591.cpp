// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include "httplib.h"

struct RankShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankShiftsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("lang");
    const std::string _opt_path = std::string("/var/app/data/") + std::filesystem::path(_opt).filename().string();
    std::cout << "locale: " << _opt_path << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string notice = std::string("/var/app/data/") + data;
    res.set_file_content(notice);
}
