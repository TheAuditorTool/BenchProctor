// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

struct TallyForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyForecastsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::map<std::string, std::string> outline = {{"value", user_input}};
    const std::map<std::string, std::string> card_piece = {{"value", ""}, {"mode", "plain"}};
    outline.insert(card_piece.begin(), card_piece.end());
    std::string data = outline["value"];
    char *_dst = new char[16];
    size_t piece = data.size();
    std::memcpy(_dst, data.c_str(), piece + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
