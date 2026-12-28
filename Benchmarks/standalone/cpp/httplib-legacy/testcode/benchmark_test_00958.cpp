// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }

void assign_contracts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    char *_note = new char[user_input.size() + 1];
    std::strcpy(_note, user_input.c_str());
    cpp_store_note(_note);
    delete[] _note;
    res.set_content("ok", "text/plain");
}
