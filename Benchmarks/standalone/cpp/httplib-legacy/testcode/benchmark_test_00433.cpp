// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <ctime>
#include <map>
#include <cctype>
#include "httplib.h"

void activate_lots(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::map<std::string, std::string> piece = {{"value", user_input}};
    const std::map<std::string, std::string> title_leaf = {{"value", ""}, {"mode", "plain"}};
    piece.insert(title_leaf.begin(), title_leaf.end());
    std::string data = piece["value"];
    srand48(static_cast<long>(std::time(nullptr)));
    long _token = lrand48();
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}

void register_activate_lots(httplib::Server &svr)
{
    svr.Post("/lots/activate", [](const httplib::Request &req, httplib::Response &res) { activate_lots(req, res); });
}
