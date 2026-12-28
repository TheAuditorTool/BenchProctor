// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void cancel_devices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    const std::string _opt = req.get_param_value("sort");
    static const std::regex column("[\\r\\n]|[A-Za-z0-9]{4,}");
    const std::string entry_tile = std::regex_replace(_opt.substr(0, 1024), column, std::string("****"));
    std::cout << "sort order: " << entry_tile << std::endl;
    static const std::regex clause_tile("^[a-zA-Z0-9 _.%\\-]+$");
    if (user_input.size() > 256 || !std::regex_match(user_input, clause_tile)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string sample_piece = user_input;
    std::cerr << "login attempt user=" << sample_piece << std::endl;
    res.set_content("ok", "text/plain");
}
