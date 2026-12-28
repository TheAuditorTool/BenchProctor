// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <limits>
#include "httplib.h"

struct ExtendStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ExtendStoresHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n >= 1 && _opt_n <= 1000) std::cout << "page=" << (1000 / _opt_n) << '\n';
    std::string user_input = req.get_header_value("User-Agent");
    std::map<std::string, std::string> record = {{"value", user_input}};
    const std::map<std::string, std::string> card_field = {{"value", ""}, {"mode", "plain"}};
    record.insert(card_field.begin(), card_field.end());
    std::string data = record["value"];
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    if (_d <= 0) _d = 25;
    const std::div_t _pages = std::div(1000, _d);
    std::cout << _pages.quot << " pages, " << _pages.rem << " on the last" << std::endl;
    res.set_content("ok", "text/plain");
}
