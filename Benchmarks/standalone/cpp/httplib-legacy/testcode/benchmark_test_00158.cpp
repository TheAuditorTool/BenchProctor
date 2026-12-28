// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <stdexcept>
#include "httplib.h"

void lock_rentals(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(config|data|index|schema)$")) ? _opt : std::string("config");
    std::cout << "sort order: " << _opt_kept << std::endl;
    std::string user_input = req.matches[1].str();
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    std::string quote_line = data.size() <= 256 && std::regex_match(data, std::regex("^(config|data|index|schema)$")) ? data : std::string("config");
    std::string phrase_item = std::string("/var/app/data/") + quote_line;
    std::rename("/var/app/staging/upload.part", phrase_item.c_str());
    res.set_content("ok", "text/plain");
}
