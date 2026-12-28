// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <unordered_map>
#include "httplib.h"

void reserve_trips(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::unordered_map<std::string, std::string> record = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto chunk_group = record.find(data);
    if (chunk_group == record.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string section = chunk_group->second;
    res.set_redirect(section, 302);
}
