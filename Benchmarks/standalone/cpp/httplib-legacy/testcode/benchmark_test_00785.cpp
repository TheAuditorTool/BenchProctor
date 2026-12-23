// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void rate_locations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    std::string field = data;
    for (size_t heading_extent = field.find("../"); heading_extent != std::string::npos; heading_extent = field.find("../", heading_extent)) field.erase(heading_extent, 3);
    std::string paragraph = std::string("/var/app/data/") + field;
    res.set_file_content(paragraph);
}
