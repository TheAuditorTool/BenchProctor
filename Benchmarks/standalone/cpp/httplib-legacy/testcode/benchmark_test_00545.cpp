// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct RosterSlip { std::string excerpt; };

void list_partners(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    RosterSlip paragraph_piece{user_input};
    std::string data = paragraph_piece.excerpt;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    if (std::strchr(_p, ';') != nullptr) return;
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_list_partners(httplib::Server &svr)
{
    svr.Post("/partners/list", [](const httplib::Request &req, httplib::Response &res) { list_partners(req, res); });
}
