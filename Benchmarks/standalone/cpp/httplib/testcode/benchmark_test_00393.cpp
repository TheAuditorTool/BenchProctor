// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include <functional>
#include "httplib.h"

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }
struct CancelShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CancelShiftsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("lang");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "showing locale " << _opt_owner.get() << std::endl;
    std::string user_input = req.get_param_value("id");
    auto clause = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = clause(user_input);
    char *_note = new char[data.size() + 1];
    std::strcpy(_note, data.c_str());
    std::unique_ptr<char[]> detail_strip(_note);
    _note = nullptr;
    cpp_store_note(detail_strip.release());
    delete[] _note;
    res.set_content("ok", "text/plain");
}
