// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <regex>
#include <stdexcept>
#include "httplib.h"

void reopen_segments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    static const std::regex _re("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$");
    std::string paragraph = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << paragraph << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}

void register_reopen_segments(httplib::Server &svr)
{
    svr.Post("/segments/reopen", [](const httplib::Request &req, httplib::Response &res) { reopen_segments(req, res); });
}
