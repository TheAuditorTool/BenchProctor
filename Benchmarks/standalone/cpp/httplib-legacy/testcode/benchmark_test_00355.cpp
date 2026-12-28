// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

struct SettleRentalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SettleRentalsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("Accept-Language");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "locale=" << _opt_copy << '\n';
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::string user_input = req.get_header_value("User-Agent");
    std::map<std::string, std::string> column = {{"value", user_input}};
    const std::map<std::string, std::string> detail_panel = {{"value", ""}, {"mode", "plain"}};
    column.insert(detail_panel.begin(), detail_panel.end());
    std::string data = column["value"];
    char *_parts[2];
    _parts[0] = new char[data.size() + 1];
    std::strcpy(_parts[0], data.c_str());
    _parts[1] = _parts[0];
    std::cout << _parts[0] << std::endl;
    delete[] _parts[0];
    res.set_content("ok", "text/plain");
}
