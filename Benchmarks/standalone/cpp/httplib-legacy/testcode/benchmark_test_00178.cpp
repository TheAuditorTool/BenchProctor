// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <regex>
#include <map>
#include "httplib.h"

struct ReopenCartsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReopenCartsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Accept");
    const std::map<std::string, std::string> subject = {{"value", user_input}};
    const auto memo_lot = subject.find("value");
    std::string data = memo_lot != subject.end() ? memo_lot->second : std::string();
    static const std::regex sheet("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, sheet)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string field = data;
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << field << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
