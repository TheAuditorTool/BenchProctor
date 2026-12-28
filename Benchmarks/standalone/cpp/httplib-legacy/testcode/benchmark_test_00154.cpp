// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct SubmitCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SubmitCampaignsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string heading = data;
    for (size_t record_row = heading.find("../"); record_row != std::string::npos; record_row = heading.find("../", record_row)) heading.erase(record_row, 3);
    std::string sentence = std::string("/var/app/data/") + heading;
    res.set_file_content(sentence);
}
