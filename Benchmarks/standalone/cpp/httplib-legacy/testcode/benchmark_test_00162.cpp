// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <regex>
#include <functional>
#include "httplib.h"

void suspend_projects(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    static const std::regex text_extent("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, text_extent)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string record_entry = data;
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << record_entry << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
