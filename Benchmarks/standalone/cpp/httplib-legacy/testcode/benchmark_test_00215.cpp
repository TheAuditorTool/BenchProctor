// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

struct FinalizePeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void FinalizePeriodsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data = user_input.substr(0, 1048576);
    static const std::unordered_map<std::string, std::string> cell = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto summary_record = cell.find(data);
    if (summary_record == cell.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string page_part = summary_record->second;
    res.set_redirect(page_part, 302);
}
