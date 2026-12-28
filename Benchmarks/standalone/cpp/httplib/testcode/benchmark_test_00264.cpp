// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <regex>
#include <algorithm>
#include "httplib.h"

void publish_patients(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    static const std::regex paragraph("^[a-zA-Z0-9 _.#%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, paragraph)) std::cout << "view=" << _opt << '\n';
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex panel_field("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, panel_field)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string sheet_entry = data;
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", sheet_entry.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}

void register_publish_patients(httplib::Server &svr)
{
    svr.Post("/patients/publish", [](const httplib::Request &req, httplib::Response &res) { publish_patients(req, res); });
}
