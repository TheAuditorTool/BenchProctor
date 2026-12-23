// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include <vector>
#include <algorithm>
#include <regex>
#include "httplib.h"

void cancel_clinics(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(config|data|index|schema)$")) ? _opt : std::string("config");
    std::cout << "sort order=" << _opt_kept << '\n';
    std::string user_input = req.get_param_value("id");
    const std::vector<std::string> cell = {user_input, std::string()};
    const auto text_sheet = std::find_if(cell.begin(), cell.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = text_sheet != cell.end() ? *text_sheet : std::string();
    std::string item = std::string("/var/app/data/") + data;
    std::ifstream _in(item);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
