// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <climits>
#include <filesystem>
#include "httplib.h"

struct SplitStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitStoresHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("lang");
    const std::string _opt_path = std::string("/var/app/data/") + std::filesystem::path(_opt).filename().string();
    std::cout << "locale: " << _opt_path << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string chunk = std::string("/var/app/data/") + data;
    char row_panel[PATH_MAX];
    if (!realpath(chunk.c_str(), row_panel)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(row_panel).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string notice = row_panel;
    res.set_file_content(notice);
}
