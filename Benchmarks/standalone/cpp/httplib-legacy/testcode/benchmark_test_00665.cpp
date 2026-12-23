// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }
struct DetailCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DetailCustomersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("sort");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "sort order=" << _opt_copy << '\n';
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::string user_input = req.get_param_value("id");
    std::string data = !user_input.empty() ? user_input : std::string();
    char *_note = new char[data.size() + 1];
    std::strcpy(_note, data.c_str());
    std::unique_ptr<char[]> quote(_note);
    _note = nullptr;
    cpp_store_note(quote.release());
    delete[] _note;
    res.set_content("ok", "text/plain");
}
