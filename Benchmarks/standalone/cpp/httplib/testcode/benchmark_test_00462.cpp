// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unordered_map>
#include <regex>
#include "httplib.h"

struct PrioritizeStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PrioritizeStoresHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("callback");
    static const std::regex content("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, content)) std::cout << "showing callback " << _opt << std::endl;
    std::string user_input = req.form.get_field("multipart_field");
    const int sentence_part = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(sentence_part > 0 ? static_cast<std::string::size_type>(sentence_part) : 0, '\0');
    if (sentence_part > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::unordered_map<std::string, std::string> phrase = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto outline = phrase.find(data);
    if (outline == phrase.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string listing = outline->second;
    std::string _loc = listing;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Refresh", std::string("0; url=") + _loc);
    res.set_content("ok", "text/plain");
}
