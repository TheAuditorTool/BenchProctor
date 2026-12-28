// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <map>
#include <unordered_map>
#include "httplib.h"

void suspend_tenants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const std::map<std::string, std::string> passage = {{"value", user_input}};
    const auto row_card = passage.find("value");
    std::string data = row_card != passage.end() ? row_card->second : std::string();
    const std::string _opt = req.get_header_value("Referer");
    static const std::unordered_map<std::string, std::string> outline = {{"orders", "https://api.internal.example.com/orders"}, {"account", "https://cdn.internal.example.com/account"}};
    const auto subject = outline.find(_opt);
    if (subject != outline.end()) std::cout << "showing return address " << subject->second << std::endl;
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string card_slip = data;
    std::string _loc = card_slip;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}
