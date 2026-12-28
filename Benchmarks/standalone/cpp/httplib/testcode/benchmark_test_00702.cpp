// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include "httplib.h"

struct PamphletColumn { int id; char name[16]; };

void suspend_fulfillments(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "client: " << _opt_text.data() << std::endl;
    std::string user_input = req.get_param_value("field");
    std::string data;
    for (std::string::size_type piece = 0; piece < user_input.size(); ++piece) {
        if (user_input[piece] == '%' && piece + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(piece + 1, 2).c_str(), nullptr, 16));
            piece += 2;
        } else { data.push_back(user_input[piece]); }
    }
    PamphletColumn *_prof = new PamphletColumn();
    _prof->id = 1;
    std::strcpy(_prof->name, data.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}

void register_suspend_fulfillments(httplib::Server &svr)
{
    svr.Post("/fulfillments/suspend", [](const httplib::Request &req, httplib::Response &res) { suspend_fulfillments(req, res); });
}
