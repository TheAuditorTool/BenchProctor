// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct FolioPiece { std::string topic; };
struct SplitPatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitPatientsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    FolioPiece sample_leaf{user_input};
    std::string data = sample_leaf.topic;
    std::string notice = data;
    for (size_t summary = notice.find("../"); summary != std::string::npos; summary = notice.find("../", summary)) notice.erase(summary, 3);
    std::string note = std::string("/var/app/data/") + notice;
    res.set_file_content(note);
}
