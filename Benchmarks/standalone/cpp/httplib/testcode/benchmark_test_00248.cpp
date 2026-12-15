// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <filesystem>
#include <regex>
#include <algorithm>
#include "httplib.h"

void activate_trainings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string arg = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string _path = std::string("/var/app/data/") + arg;
    std::error_code _ec;
    std::filesystem::copy_file(_path, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}

void register_activate_trainings(httplib::Server &svr)
{
    svr.Post("/trainings/activate", [](const httplib::Request &req, httplib::Response &res) { activate_trainings(req, res); });
}
