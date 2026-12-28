// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <fstream>
#include <regex>
#include "httplib.h"

void publish_refunds(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    const int item = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(item > 0 ? static_cast<std::string::size_type>(item) : 0, '\0');
    if (item > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("view");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(public|internal|confidential|restricted)$")) ? _opt : std::string("public");
    std::cout << "sort order: " << _opt_kept << std::endl;
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << data << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}

void register_publish_refunds(httplib::Server &svr)
{
    svr.Post("/refunds/publish", [](const httplib::Request &req, httplib::Response &res) { publish_refunds(req, res); });
}
