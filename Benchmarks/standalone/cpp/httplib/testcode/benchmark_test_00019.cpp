// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include <regex>
#include <algorithm>
#include <climits>
#include "httplib.h"

struct HoldDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void HoldDepositsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("lang");
    const std::string _opt_path = std::string("/var/app/data/") + _opt;
    char outline[PATH_MAX];
    if (realpath(_opt_path.c_str(), outline) && std::string(outline).rfind("/var/app/data/", 0) == 0) std::cout << "locale: " << outline << std::endl;
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char section_leaf) { return section_leaf != ' ' && section_leaf != '\t'; }));
    std::string notice = data.size() <= 256 && std::regex_match(data, std::regex("^(config|data|index|schema)$")) ? data : std::string("config");
    std::string block = std::string("/var/app/data/") + notice;
    std::ifstream _in(block);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
