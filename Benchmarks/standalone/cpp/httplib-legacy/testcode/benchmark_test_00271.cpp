// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <vector>
#include <algorithm>
#include "httplib.h"

struct ReassignMembershipsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReassignMembershipsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const std::vector<std::string> notice = {user_input, std::string()};
    const auto entry_part = std::find_if(notice.begin(), notice.end(), [](const std::string &part) { return !part.empty(); });
    std::string data = entry_part != notice.end() ? *entry_part : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$");
    std::string heading = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cerr << "login attempt user=" << heading << std::endl;
    res.set_content("ok", "text/plain");
}
