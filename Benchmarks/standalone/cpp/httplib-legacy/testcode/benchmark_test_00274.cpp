// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include <map>
#include "httplib.h"

void activate_shipments(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "locale: " << _opt_owner.get() << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    const std::map<std::string, std::string> panel = {{"value", user_input}};
    const auto note_column = panel.find("value");
    std::string data = note_column != panel.end() ? note_column->second : std::string();
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    std::cout << _p << std::endl;
    res.set_content("ok", "text/plain");
}

void register_activate_shipments(httplib::Server &svr)
{
    svr.Post("/shipments/activate", [](const httplib::Request &req, httplib::Response &res) { activate_shipments(req, res); });
}
