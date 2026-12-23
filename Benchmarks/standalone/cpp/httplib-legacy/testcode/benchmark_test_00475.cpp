// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <fstream>
#include "httplib.h"

void activate_appointments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const int cell = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(cell > 0 ? static_cast<std::string::size_type>(cell) : 0, '\0');
    if (cell > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _opt = req.get_header_value("Accept-Language");
    if (!_opt.empty() && (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r'))
        _opt.insert(_opt.begin(), '\'');
    std::string item_group;
    for (char posting : _opt) { if (posting == '"') item_group += '"'; item_group += posting; }
    std::ofstream field("/var/app/data/locales.csv", std::ios::app);
    field << "locale,\"" << item_group << "\"" << std::endl;
    static const std::regex caption("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, caption)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string card_field = data;
    std::string _export = std::string("user,status\r\n") + card_field + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
