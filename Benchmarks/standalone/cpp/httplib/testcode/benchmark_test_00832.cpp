// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <map>
#include "httplib.h"

void schedule_tickets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::map<std::string, std::string> draft = {{"value", user_input}};
    const std::map<std::string, std::string> heading_tile = {{"value", ""}, {"mode", "plain"}};
    draft.insert(heading_tile.begin(), heading_tile.end());
    std::string data = draft["value"];
    const std::string _opt = req.get_param_value("per_page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    std::memset(&_opt_rows, 0, sizeof(_opt_rows));
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "page size: " << _opt_rows << std::endl;
    int _last_digit;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') _last_digit = _ch - '0';
    std::cout << "last digit " << _last_digit << std::endl;
    res.set_content("ok", "text/plain");
}
