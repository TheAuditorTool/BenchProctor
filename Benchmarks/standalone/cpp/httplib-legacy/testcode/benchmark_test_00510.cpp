// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <regex>
#include "httplib.h"

void create_suppliers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string data;
    data.reserve(user_input.size());
    for (char cell : user_input) { if (cell == '\0') break; data.push_back(cell); }
    const std::string _opt = req.get_param_value("lang");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(public|internal|confidential|restricted)$")) ? _opt : std::string("public");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    std::string extent_row = data;
    if (!extent_row.empty() && (extent_row[0] == '=' || extent_row[0] == '+' || extent_row[0] == '-' || extent_row[0] == '@' || extent_row[0] == '\t' || extent_row[0] == '\r'))
        extent_row.insert(extent_row.begin(), '\'');
    std::string phrase;
    for (char cell : extent_row) { if (cell == '"') phrase += '"'; phrase += cell; }
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user,\"" << phrase << "\",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
