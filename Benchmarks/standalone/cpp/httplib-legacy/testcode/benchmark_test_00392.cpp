// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <fstream>
#include <regex>
#include "httplib.h"

void review_devices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    const int draft_batch = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(draft_batch > 0 ? static_cast<std::string::size_type>(draft_batch) : 0, '\0');
    if (draft_batch > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("view");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(public|internal|confidential|restricted)$")) ? _opt : std::string("public");
    std::cout << "sort order: " << _opt_kept << std::endl;
    std::string detail_panel = data.size() <= 256 && std::regex_match(data, std::regex("^(public|internal|confidential|restricted)$")) ? data : std::string("public");
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << detail_panel << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
