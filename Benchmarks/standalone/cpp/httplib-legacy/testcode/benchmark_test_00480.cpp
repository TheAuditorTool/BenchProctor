// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include <memory>
#include "httplib.h"

struct CacheEntry { const char *label; };

void reserve_reservations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::map<std::string, std::string> summary = {{"value", user_input}};
    const auto block_unit = summary.find("value");
    std::string data = block_unit != summary.end() ? block_unit->second : std::string();
    const std::string _opt = req.get_param_value("sort");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "sort order=" << _opt_owner.get() << '\n';
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    CacheEntry _entry{_name};
    delete[] _name;
    std::cout << _entry.label << std::endl;
    res.set_content("ok", "text/plain");
}

void register_reserve_reservations(httplib::Server &svr)
{
    svr.Post("/reservations/reserve", [](const httplib::Request &req, httplib::Response &res) { reserve_reservations(req, res); });
}
