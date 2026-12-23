// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <regex>
#include "httplib.h"

void extend_contacts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    static const std::regex sheet("^[a-zA-Z0-9 _.#%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, sheet) ? _opt : std::string("default");
    std::cout << "view=" << _opt_kept << '\n';
    std::string user_input = req.get_header_value("Authorization");
    std::string card_field = user_input.size() <= 256 && std::regex_match(user_input, std::regex("^(public|internal|confidential|restricted)$")) ? user_input : std::string("public");
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << card_field << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
