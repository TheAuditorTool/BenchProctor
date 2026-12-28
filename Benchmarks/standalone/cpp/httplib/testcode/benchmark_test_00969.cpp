// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <stdexcept>
#include <regex>
#include "httplib.h"

void confirm_discounts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(public|internal|confidential|restricted)$")) ? _opt : std::string("public");
    std::cout << "sort order=" << _opt_kept << '\n';
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << data << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}

void register_confirm_discounts(httplib::Server &svr)
{
    svr.Post("/discounts/confirm", [](const httplib::Request &req, httplib::Response &res) { confirm_discounts(req, res); });
}
