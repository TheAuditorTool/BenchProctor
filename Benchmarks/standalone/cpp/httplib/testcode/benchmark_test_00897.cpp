// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include "httplib.h"

struct PamphletStack { std::string notice; };

void suspend_projects(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    PamphletStack sentence_part{user_input};
    std::string data = sentence_part.notice;
    std::string part_card = std::string("/var/app/data/") + std::filesystem::path(data).filename().string();
    res.set_file_content(part_card);
}

void register_suspend_projects(httplib::Server &svr)
{
    svr.Post("/projects/suspend", [](const httplib::Request &req, httplib::Response &res) { suspend_projects(req, res); });
}
