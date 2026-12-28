// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <map>
#include "httplib.h"

void reserve_segments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    static const std::regex block("^[a-zA-Z0-9 _.%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, block)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string item_entry = data;
    std::cerr << "login attempt user=" << item_entry << std::endl;
    res.set_content("ok", "text/plain");
}
