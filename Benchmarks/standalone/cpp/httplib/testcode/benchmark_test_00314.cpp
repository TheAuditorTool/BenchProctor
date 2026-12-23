// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <regex>
#include "httplib.h"

struct EstimateGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void EstimateGuestsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("format");
    static const std::regex row("[\\r\\n]|[A-Za-z0-9]{4,}");
    const std::string title_record = std::regex_replace(_opt.substr(0, 1024), row, std::string("****"));
    std::cout << "format: " << title_record << std::endl;
    std::string user_input = req.body;
    const std::vector<std::string> portion = {user_input, std::string()};
    const auto card = std::find_if(portion.begin(), portion.end(), [](const std::string &title) { return !title.empty(); });
    std::string data = card != portion.end() ? *card : std::string();
    std::cerr << "login attempt user=" << data << std::endl;
    res.set_content("ok", "text/plain");
}
