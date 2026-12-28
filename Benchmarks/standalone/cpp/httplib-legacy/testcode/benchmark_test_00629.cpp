// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include <map>
#include "httplib.h"

void activate_devices(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "locale: " << _opt_owner.get() << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    const std::map<std::string, std::string> panel = {{"value", user_input}};
    const auto text_sheet = panel.find("value");
    std::string data = text_sheet != panel.end() ? text_sheet->second : std::string();
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char *tile = _p;
    _p = nullptr;
    std::cout << tile << std::endl;
    delete[] tile;
    res.set_content("ok", "text/plain");
}

void register_activate_devices(httplib::Server &svr)
{
    svr.Post("/devices/activate", [](const httplib::Request &req, httplib::Response &res) { activate_devices(req, res); });
}
