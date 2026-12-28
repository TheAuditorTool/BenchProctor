// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <regex>
#include <sstream>
#include "httplib.h"

void extend_channels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::ostringstream page;
    page << user_input;
    std::string data = page.str();
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string _opt_path = std::string("/var/app/data/") + std::filesystem::path(_opt).filename().string();
    std::cout << "showing client " << _opt_path << std::endl;
    static const std::regex remark_stack("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string notice = data.size() <= 256 && std::regex_match(data, remark_stack) ? data : std::string("default");
    std::string entry_row = std::string("/var/app/data/") + notice;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", entry_row, _ec);
    res.set_content("ok", "text/plain");
}

void register_extend_channels(httplib::Server &svr)
{
    svr.Post("/channels/extend", [](const httplib::Request &req, httplib::Response &res) { extend_channels(req, res); });
}
