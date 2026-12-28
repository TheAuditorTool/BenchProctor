// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <unordered_map>
#include <regex>
#include "httplib.h"

struct CancelDevicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CancelDevicesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const std::vector<std::string> block = {user_input, std::string()};
    const auto content_column = std::find_if(block.begin(), block.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = content_column != block.end() ? *content_column : std::string();
    const std::string _opt = req.get_header_value("Referer");
    static const std::regex memo("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, memo)) std::cout << "return address=" << _opt << '\n';
    static const std::unordered_map<std::string, std::string> record_panel = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto strip_sheet = record_panel.find(data);
    if (strip_sheet == record_panel.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string draft_item = strip_sheet->second;
    res.set_redirect(draft_item, 302);
}
