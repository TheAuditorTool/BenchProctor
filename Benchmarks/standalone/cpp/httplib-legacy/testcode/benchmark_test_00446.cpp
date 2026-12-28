// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include "httplib.h"

void merge_bookings(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "format: " << _opt_text << std::endl;
    std::string user_input = req.get_param_value("id");
    const std::string::size_type clause = 1048576;
    auto topic_piece = [clause](const std::string &topic) { return topic.size() > clause ? topic.substr(0, clause) : topic; };
    std::string data = topic_piece(user_input);
    char _dst[32];
    std::snprintf(_dst, sizeof(_dst), "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}

void register_merge_bookings(httplib::Server &svr)
{
    svr.Post("/bookings/merge", [](const httplib::Request &req, httplib::Response &res) { merge_bookings(req, res); });
}
