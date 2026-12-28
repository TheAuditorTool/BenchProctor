// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <map>
#include <cctype>
#include "httplib.h"

struct ReconcilePickupsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReconcilePickupsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Referer");
    const std::map<std::string, std::string> phrase = {{"value", user_input}};
    const auto text_block = phrase.find("value");
    std::string data = text_block != phrase.end() ? text_block->second : std::string();
    std::srand((unsigned)std::time(nullptr));
    int _token = std::rand();
    char _hex[17];
    std::snprintf(_hex, sizeof(_hex), "%016llx", static_cast<unsigned long long>(_token));
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _hex << std::endl;
    res.set_content("ok", "text/plain");
}
