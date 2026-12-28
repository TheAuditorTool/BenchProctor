// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include <regex>
#include "httplib.h"

void duplicate_estimates(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    static const std::regex element("^[a-zA-Z0-9 _.#%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, element) ? _opt : std::string("default");
    std::cout << "locale: " << _opt_kept << std::endl;
    std::string user_input = req.get_param_value("id");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char section_batch) { return section_batch != ' ' && section_batch != '\t'; }));
    std::string _export = std::string("user,status\r\n") + data + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
