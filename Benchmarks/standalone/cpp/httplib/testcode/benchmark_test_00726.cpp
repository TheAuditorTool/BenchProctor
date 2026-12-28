// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <climits>
#include "httplib.h"

void split_milestones(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    const int summary = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(summary > 0 ? static_cast<std::string::size_type>(summary) : 0, '\0');
    if (summary > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string _opt_path = std::string("/var/app/data/") + _opt;
    char segment_sheet[PATH_MAX];
    if (realpath(_opt_path.c_str(), segment_sheet) && std::string(segment_sheet).rfind("/var/app/data/", 0) == 0) std::cout << "client: " << segment_sheet << std::endl;
    std::string chunk = std::string("/var/app/data/") + data;
    std::remove(chunk.c_str());
    res.set_content("ok", "text/plain");
}
