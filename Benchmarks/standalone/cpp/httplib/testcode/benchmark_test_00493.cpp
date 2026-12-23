// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include "httplib.h"

struct ChronicleLine { int id; char name[16]; };
struct ExtendExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ExtendExpensesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::ostringstream record;
    record << user_input;
    std::string data = record.str();
    const std::string _opt = req.get_param_value("view");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing view " << _opt_text << std::endl;
    ChronicleLine *_prof = new ChronicleLine();
    _prof->id = 1;
    std::strcpy(_prof->name, data.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
