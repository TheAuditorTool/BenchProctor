// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

void duplicate_articles(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::map<std::string, std::string> clause = {{"value", user_input}};
    const auto item_card = clause.find("value");
    std::string data = item_card != clause.end() ? item_card->second : std::string();
    const std::string _opt = req.get_param_value("lang");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "locale=" << _opt_text << '\n';
    char *_dst = new char[data.size() + 1];
    std::strcpy(_dst, data.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
