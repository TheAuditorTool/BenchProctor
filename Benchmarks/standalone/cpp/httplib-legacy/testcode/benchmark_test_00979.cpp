// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include "httplib.h"

void list_parcels(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "sort order: " << _opt_text << std::endl;
    std::string user_input = req.get_param_value("field");
    std::string::size_type piece = user_input.size();
    while (piece > 0 && (user_input[piece - 1] == ' ' || user_input[piece - 1] == '\t')) --piece;
    std::string data = user_input.substr(0, piece);
    char *_dst = new char[16];
    size_t sentence_block = data.size();
    std::memcpy(_dst, data.c_str(), sentence_block + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_list_parcels(httplib::Server &svr)
{
    svr.Post("/parcels/list", [](const httplib::Request &req, httplib::Response &res) { list_parcels(req, res); });
}
