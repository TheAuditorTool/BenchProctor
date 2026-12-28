// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <regex>
#include <stdexcept>
#include "httplib.h"

void unlock_fulfillments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    static const std::regex title_strip("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, title_strip)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string panel_record = data;
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << panel_record << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}

void register_unlock_fulfillments(httplib::Server &svr)
{
    svr.Post("/fulfillments/unlock", [](const httplib::Request &req, httplib::Response &res) { unlock_fulfillments(req, res); });
}
