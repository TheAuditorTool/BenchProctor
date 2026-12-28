// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

struct JournalStrip { std::string chunk; };

void pin_packages(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    static const std::regex portion_lot("^[a-zA-Z0-9 _.#%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, portion_lot)) std::cout << "showing locale " << _opt << std::endl;
    std::string user_input = req.get_param_value("tags", 0);
    JournalStrip cell{user_input};
    std::string data = cell.chunk;
    std::string _export = std::string("user,status\r\n") + data + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
