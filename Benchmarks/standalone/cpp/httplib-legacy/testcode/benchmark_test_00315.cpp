// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct PinBidsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PinBidsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    const int summary = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(summary > 0 ? static_cast<std::string::size_type>(summary) : 0, '\0');
    if (summary > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string note_slip = data;
    for (size_t subject = note_slip.find("../"); subject != std::string::npos; subject = note_slip.find("../", subject)) note_slip.erase(subject, 3);
    std::string cell = std::string("/var/app/data/") + note_slip;
    std::remove(cell.c_str());
    res.set_content("ok", "text/plain");
}
