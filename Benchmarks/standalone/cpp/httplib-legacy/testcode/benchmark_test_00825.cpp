// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <unordered_map>
#include "httplib.h"

void activate_memberships(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::string _opt = req.get_param_value("mirror");
    static const std::unordered_map<std::string, std::string> entry = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto record_entry = entry.find(_opt);
    if (record_entry != entry.end()) std::cout << "showing mirror " << record_entry->second << std::endl;
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (user_input.size() > 2048 || !std::regex_match(user_input, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string fragment = user_input;
    res.set_redirect(fragment, 302);
}
