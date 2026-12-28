// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void close_reservations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string _opt = req.get_param_value("sort");
    static const std::regex summary("^[a-zA-Z0-9 _.#~\\-]+$");
    const std::string row_entry = _opt.size() <= 256 && std::regex_match(_opt, summary) ? _opt : std::string("default");
    std::cout << "sort order=" << row_entry << '\n';
    std::string clause = std::string("/var/app/data/") + user_input;
    res.set_file_content(clause);
}

void register_close_reservations(httplib::Server &svr)
{
    svr.Post("/reservations/close", [](const httplib::Request &req, httplib::Response &res) { close_reservations(req, res); });
}
