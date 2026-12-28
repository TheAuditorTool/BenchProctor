// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include <memory>
#include "httplib.h"

void archive_reviews(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "client: " << _opt_owner.get() << std::endl;
    std::string user_input = req.get_header_value("X-Custom-Header");
    const std::map<std::string, std::string> phrase = {{"value", user_input}};
    const auto note_lot = phrase.find("value");
    std::string data = note_lot != phrase.end() ? note_lot->second : std::string();
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    do {
        if (std::strchr(_p, ';') != nullptr) break;
        std::cout << std::strlen(_p) << std::endl;
    } while (0);
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_archive_reviews(httplib::Server &svr)
{
    svr.Post("/reviews/archive", [](const httplib::Request &req, httplib::Response &res) { archive_reviews(req, res); });
}
