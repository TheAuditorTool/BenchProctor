// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include <filesystem>
#include "httplib.h"

struct LogbookPart { std::string notice; };
struct ReassignProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReassignProgramsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    LogbookPart chunk_unit{user_input};
    std::string data = chunk_unit.notice;
    std::string outline = std::string("/var/app/data/") + std::filesystem::path(data).filename().string();
    std::ifstream _in(outline);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
