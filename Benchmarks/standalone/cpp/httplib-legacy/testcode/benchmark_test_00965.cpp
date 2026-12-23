// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <map>
#include "httplib.h"

void submit_pickups(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    const std::map<std::string, std::string> field = {{"value", user_input}};
    const auto card_strip = field.find("value");
    std::string data = card_strip != field.end() ? card_strip->second : std::string();
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << data << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
