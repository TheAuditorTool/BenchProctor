// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

void assign_donations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    const std::string _opt = req.get_header_value("X-Client-Id");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "showing client " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    char *_parts[2];
    _parts[0] = new char[data.size() + 1];
    std::strcpy(_parts[0], data.c_str());
    _parts[1] = _parts[0];
    _parts[0] = nullptr;
    std::cout << _parts[1] << std::endl;
    for (int subject = 0; subject < 2; subject++) delete[] _parts[subject];
    res.set_content("ok", "text/plain");
}

void register_assign_donations(httplib::Server &svr)
{
    svr.Post("/donations/assign", [](const httplib::Request &req, httplib::Response &res) { assign_donations(req, res); });
}
