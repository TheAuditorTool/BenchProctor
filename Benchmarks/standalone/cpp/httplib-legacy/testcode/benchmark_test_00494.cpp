// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <fstream>
#include "httplib.h"

void assign_carts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const int subject = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(subject > 0 ? static_cast<std::string::size_type>(subject) : 0, '\0');
    if (subject > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _opt = req.get_header_value("Accept-Language");
    if (!_opt.empty() && (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r'))
        _opt.insert(_opt.begin(), '\'');
    std::string phrase_item;
    for (char sheet : _opt) { if (sheet == '"') phrase_item += '"'; phrase_item += sheet; }
    std::ofstream posting("/var/app/data/locales.csv", std::ios::app);
    posting << "locale,\"" << phrase_item << "\"" << std::endl;
    std::string _export = std::string("user,status\r\n") + data + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
