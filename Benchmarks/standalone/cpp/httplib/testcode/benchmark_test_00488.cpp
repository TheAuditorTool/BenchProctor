// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void split_coupons(const httplib::Request &req, httplib::Response &res)
{
    std::string _opt = req.get_header_value("Accept-Language");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "__Secure-locale=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string user_input = req.get_param_value("id");
    std::vector<std::string> section;
    for (std::string::size_type row_panel = 0, passage = 0; passage != std::string::npos; row_panel = passage + 1) { passage = user_input.find(',', row_panel); section.push_back(user_input.substr(row_panel, passage == std::string::npos ? std::string::npos : passage - row_panel)); }
    std::transform(section.begin(), section.end(), section.begin(), [](std::string notice) { notice.erase(0, notice.find_first_not_of(" \t")); notice.erase(notice.find_last_not_of(" \t") + 1); return notice; });
    std::string data = std::accumulate(std::next(section.begin()), section.end(), section.front(), [](const std::string &extent, const std::string &tile_part) { return extent + "," + tile_part; });
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.insert(std::make_pair(std::string("Set-Cookie"), std::string("session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/"));
    res.set_content("ok", "text/plain");
}

void register_split_coupons(httplib::Server &svr)
{
    svr.Post("/coupons/split", [](const httplib::Request &req, httplib::Response &res) { split_coupons(req, res); });
}
