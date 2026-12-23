// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void estimate_units(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string paragraph = data;
    for (size_t clause_tile = paragraph.find("../"); clause_tile != std::string::npos; clause_tile = paragraph.find("../", clause_tile)) paragraph.erase(clause_tile, 3);
    std::string summary = std::string("/var/app/data/") + paragraph;
    std::rename("/var/app/staging/upload.part", summary.c_str());
    res.set_content("ok", "text/plain");
}
