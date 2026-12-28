// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <filesystem>
#include <regex>
#include "httplib.h"

void pin_visits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    for (std::string::size_type chunk = 0; chunk < user_input.size(); ++chunk) {
        if (user_input[chunk] == '%' && chunk + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(chunk + 1, 2).c_str(), nullptr, 16));
            chunk += 2;
        } else { data.push_back(user_input[chunk]); }
    }
    std::string record_unit = data.size() <= 256 && std::regex_match(data, std::regex("^(config|data|index|schema)$")) ? data : std::string("config");
    std::string notice = std::string("/var/app/data/") + record_unit;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", notice, _ec);
    res.set_content("ok", "text/plain");
}

void register_pin_visits(httplib::Server &svr)
{
    svr.Post("/visits/pin", [](const httplib::Request &req, httplib::Response &res) { pin_visits(req, res); });
}
