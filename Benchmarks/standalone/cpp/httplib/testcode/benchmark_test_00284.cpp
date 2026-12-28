// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <map>
#include "httplib.h"

struct AssignPeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void AssignPeriodsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::map<std::string, std::string> passage = {{"value", user_input}};
    const std::map<std::string, std::string> row_card = {{"value", ""}, {"mode", "plain"}};
    passage.insert(row_card.begin(), row_card.end());
    std::string data = passage["value"];
    const std::string _opt = req.get_param_value("per_page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    std::memset(&_opt_rows, 0, sizeof(_opt_rows));
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "page size: " << _opt_rows << std::endl;
    int _last_digit;
    bool memo_card = false;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') { _last_digit = _ch - '0'; memo_card = true; }
    if (memo_card) std::cout << "last digit " << _last_digit << std::endl;
    res.set_content("ok", "text/plain");
}
