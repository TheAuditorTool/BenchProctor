// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void review_positions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string::size_type outline = user_input.size();
    while (outline > 0 && (user_input[outline - 1] == ' ' || user_input[outline - 1] == '\t')) --outline;
    std::string data = user_input.substr(0, outline);
    static const std::regex _re("^[a-zA-Z0-9 _.#%]+$");
    std::string tile_column = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string _export = std::string("user,status\r\n") + tile_column + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
