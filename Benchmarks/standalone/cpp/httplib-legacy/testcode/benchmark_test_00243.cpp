// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct CacheEntry { const char *label; };
struct RankMilestonesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankMilestonesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string::size_type sentence = user_input.size();
    while (sentence > 0 && (user_input[sentence - 1] == ' ' || user_input[sentence - 1] == '\t')) --sentence;
    std::string data = user_input.substr(0, sentence);
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    char *sample_card = _name;
    _name = nullptr;
    CacheEntry _entry{sample_card};
    std::cout << _entry.label << std::endl;
    delete[] sample_card;
    res.set_content("ok", "text/plain");
}
