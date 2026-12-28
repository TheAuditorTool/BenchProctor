// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void reserve_devices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::string data;
    if (!user_input.empty()) data = user_input;
    const std::string _opt = req.get_param_value("lang");
    static const std::regex section("^[a-zA-Z0-9 _.#~\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, section) ? _opt : std::string("default");
    std::cout << "locale=" << _opt_kept << '\n';
    static const char *record_entry[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string sentence = "report.pdf";
    for (const char *cell_tile : record_entry) if (data == cell_tile) { sentence = cell_tile; break; }
    std::string listing_card = std::string("/var/app/data/") + sentence;
    if (FILE *_f = std::fopen(listing_card.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}

void register_reserve_devices(httplib::Server &svr)
{
    svr.Post("/devices/reserve", [](const httplib::Request &req, httplib::Response &res) { reserve_devices(req, res); });
}
