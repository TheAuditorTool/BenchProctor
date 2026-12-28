// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <sstream>
#include "httplib.h"

struct VolumeTile { int id; char name[16]; };

void approve_invoices(const httplib::Request &req, httplib::Response &res)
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
    VolumeTile *_prof = new VolumeTile();
    _prof->id = 1;
    std::strcpy(_prof->name, data.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
