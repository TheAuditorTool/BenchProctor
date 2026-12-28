// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <stdexcept>
#include "httplib.h"

struct PlanChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PlanChannelsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    static const std::regex column_extent("^[a-zA-Z0-9 _.%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, column_extent)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string topic_page = data;
    std::cerr << "login attempt user=" << topic_page << std::endl;
    res.set_content("ok", "text/plain");
}
