// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

struct ShowPaymentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ShowPaymentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    const std::map<std::string, std::string> chunk = {{"value", user_input}};
    const auto record_piece = chunk.find("value");
    std::string data = record_piece != chunk.end() ? record_piece->second : std::string();
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    res.set_content("ok", "text/plain");
}
