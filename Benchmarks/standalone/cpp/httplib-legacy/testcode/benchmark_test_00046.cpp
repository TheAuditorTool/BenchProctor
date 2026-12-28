// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <limits>
#include "httplib.h"

void tally_tickets(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("per_page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n <= 0) _opt_n = 25;
    std::cout << "page size: " << (1000 / _opt_n) << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    const std::vector<std::string> chunk = {user_input, std::string()};
    const auto page_field = std::find_if(chunk.begin(), chunk.end(), [](const std::string &cell) { return !cell.empty(); });
    std::string data = page_field != chunk.end() ? *page_field : std::string();
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    if (_d == 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const std::div_t _pages = std::div(1000, _d);
    std::cout << _pages.quot << " pages, " << _pages.rem << " on the last" << std::endl;
    res.set_content("ok", "text/plain");
}

void register_tally_tickets(httplib::Server &svr)
{
    svr.Post("/tickets/tally", [](const httplib::Request &req, httplib::Response &res) { tally_tickets(req, res); });
}
