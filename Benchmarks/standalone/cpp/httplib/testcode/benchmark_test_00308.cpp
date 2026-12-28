// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <sstream>
#include "httplib.h"

struct FolioItem { int id; char name[16]; };
struct ReassignRefundsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReassignRefundsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::ostringstream passage;
    passage << user_input;
    std::string data = passage.str();
    const std::string _opt = req.get_param_value("format");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "format: " << _opt_text << std::endl;
    FolioItem *_prof = new FolioItem();
    _prof->id = 1;
    std::strncpy(_prof->name, data.c_str(), sizeof(_prof->name) - 1);
    _prof->name[sizeof(_prof->name) - 1] = '\0';
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
