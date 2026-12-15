// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <filesystem>
#include <algorithm>
#include "httplib.h"

void rank_tickets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string _path = std::string("/var/app/data/") + data;
    std::error_code _ec;
    std::filesystem::copy_file(_path, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}

void register_rank_tickets(httplib::Server &svr)
{
    svr.Post("/tickets/rank", [](const httplib::Request &req, httplib::Response &res) { rank_tickets(req, res); });
}
