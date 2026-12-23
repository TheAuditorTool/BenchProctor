// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <regex>
#include "httplib.h"

void archive_bookings(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(public|internal|confidential|restricted)$")) ? _opt : std::string("public");
    std::cout << "sort order: " << _opt_kept << std::endl;
    std::string user_input = req.get_header_value("Referer");
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << user_input << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}

void register_archive_bookings(httplib::Server &svr)
{
    svr.Post("/bookings/archive", [](const httplib::Request &req, httplib::Response &res) { archive_bookings(req, res); });
}
