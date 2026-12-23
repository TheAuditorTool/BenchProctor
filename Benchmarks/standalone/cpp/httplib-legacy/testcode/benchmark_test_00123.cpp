// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

struct ArchiveDeliveriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ArchiveDeliveriesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("sort");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "sort order: " << _opt_text << std::endl;
    std::string user_input = req.body;
    std::string data;
    if (!user_input.empty()) data = user_input;
    struct RegisterStrip { int id; std::vector<char> name; };
    RegisterStrip *_prof = new RegisterStrip{1, std::vector<char>(data.size() + 1)};
    std::strcpy(_prof->name.data(), data.c_str());
    std::cout << _prof->id << " " << _prof->name.data() << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
