// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <regex>
#include "httplib.h"

void assign_batches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::vector<std::string> memo_group = {user_input, std::string()};
    const auto fragment = std::find_if(memo_group.begin(), memo_group.end(), [](const std::string &card) { return !card.empty(); });
    std::string data = fragment != memo_group.end() ? *fragment : std::string();
    const std::string _opt = req.get_param_value("view");
    static const std::regex section("[\\r\\n]|[A-Za-z0-9]{4,}");
    const std::string quote_unit = std::regex_replace(_opt.substr(0, 1024), section, std::string("****"));
    std::cout << "view: " << quote_unit << std::endl;
    std::cerr << "login attempt user=" << data << std::endl;
    res.set_content("ok", "text/plain");
}
