// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void rate_rewards(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string::size_type summary = user_input.size();
    while (summary > 0 && (user_input[summary - 1] == ' ' || user_input[summary - 1] == '\t')) --summary;
    std::string data = user_input.substr(0, summary);
    const std::string _opt = req.get_param_value("sort");
    static const std::regex sample_entry("^[a-zA-Z0-9 _.%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, sample_entry) ? _opt : std::string("default");
    std::cout << "sort order: " << _opt_kept << std::endl;
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", data.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}

void register_rate_rewards(httplib::Server &svr)
{
    svr.Post("/rewards/rate", [](const httplib::Request &req, httplib::Response &res) { rate_rewards(req, res); });
}
