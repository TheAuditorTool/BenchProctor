// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void assign_tickets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string::size_type _trim_end = user_input.size();
    while (_trim_end > 0 && (user_input[_trim_end - 1] == ' ' || user_input[_trim_end - 1] == '\t')) --_trim_end;
    std::string data = user_input.substr(0, _trim_end);
    char *_parts[2];
    _parts[0] = new char[data.size() + 1];
    std::strcpy(_parts[0], data.c_str());
    _parts[1] = std::strchr(_parts[0], ';') != nullptr ? _parts[0] : nullptr;
    std::cout << _parts[0] << std::endl;
    for (int _k = 0; _k < 2; _k++) delete[] _parts[_k];
    res.set_content("ok", "text/plain");
}

void register_assign_tickets(httplib::Server &svr)
{
    svr.Post("/tickets/assign", [](const httplib::Request &req, httplib::Response &res) { assign_tickets(req, res); });
}
