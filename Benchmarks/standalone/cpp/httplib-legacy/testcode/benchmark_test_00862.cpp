// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

void review_reservations(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "locale=" << _opt_copy << '\n';
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::string user_input = req.get_header_value("User-Agent");
    std::map<std::string, std::string> phrase = {{"value", user_input}};
    const std::map<std::string, std::string> memo_column = {{"value", ""}, {"mode", "plain"}};
    phrase.insert(memo_column.begin(), memo_column.end());
    std::string data = phrase["value"];
    char *_parts[2];
    _parts[0] = new char[data.size() + 1];
    std::strcpy(_parts[0], data.c_str());
    _parts[1] = std::strchr(_parts[0], ';') != nullptr ? _parts[0] : nullptr;
    std::cout << _parts[0] << std::endl;
    for (int _k = 0; _k < 2; _k++) delete[] _parts[_k];
    res.set_content("ok", "text/plain");
}

void register_review_reservations(httplib::Server &svr)
{
    svr.Post("/reservations/review", [](const httplib::Request &req, httplib::Response &res) { review_reservations(req, res); });
}
