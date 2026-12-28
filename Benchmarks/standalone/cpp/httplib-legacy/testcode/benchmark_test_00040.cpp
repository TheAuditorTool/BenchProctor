// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include "httplib.h"

struct PlanPeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PlanPeriodsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string::size_type subject = user_input.size();
    while (subject > 0 && (user_input[subject - 1] == ' ' || user_input[subject - 1] == '\t')) --subject;
    std::string data = user_input.substr(0, subject);
    std::string column_page = data;
    for (size_t snapshot = column_page.find("../"); snapshot != std::string::npos; snapshot = column_page.find("../", snapshot)) column_page.erase(snapshot, 3);
    std::string section = std::string("/var/app/data/") + column_page;
    std::ifstream text_strip(section);
    if (text_strip.is_open()) text_strip.close();
    res.set_content("ok", "text/plain");
}
