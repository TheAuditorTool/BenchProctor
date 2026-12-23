// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include <regex>
#include "httplib.h"

void show_itineraries(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    const std::string _opt_path = std::string("/var/app/data/") + _opt.substr(_opt.find_last_of('/') + 1);
    std::cout << "showing view " << _opt_path << std::endl;
    std::string user_input = req.get_param_value("field");
    static const std::regex column_entry("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string summary = user_input.size() <= 256 && std::regex_match(user_input, column_entry) ? user_input : std::string("default");
    std::string paragraph = std::string("/var/app/data/") + summary;
    std::ifstream _in(paragraph);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}

void register_show_itineraries(httplib::Server &svr)
{
    svr.Post("/itineraries/show", [](const httplib::Request &req, httplib::Response &res) { show_itineraries(req, res); });
}
