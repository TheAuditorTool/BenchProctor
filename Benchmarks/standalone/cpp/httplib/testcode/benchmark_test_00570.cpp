// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <regex>
#include "httplib.h"

struct RankUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankUnitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const std::vector<std::string> entry = {user_input, std::string()};
    const auto text_part = std::find_if(entry.begin(), entry.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = text_part != entry.end() ? *text_part : std::string();
    const std::string _opt = req.get_header_value("Referer");
    static const std::regex passage("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, passage)) std::cout << "return address=" << _opt << '\n';
    res.set_redirect(data, 302);
}
