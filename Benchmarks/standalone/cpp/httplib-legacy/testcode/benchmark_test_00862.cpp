// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

struct RateBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RateBenefitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::string _opt = req.get_param_value("mirror");
    static const std::unordered_map<std::string, std::string> fragment = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto field_part = fragment.find(_opt);
    if (field_part != fragment.end()) std::cout << "showing mirror " << field_part->second << std::endl;
    res.set_redirect(user_input, 302);
}
