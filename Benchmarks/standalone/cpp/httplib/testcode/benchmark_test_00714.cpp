// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }

void reassign_deposits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = !user_input.empty() ? user_input : std::string();
    char *_note = new char[data.size() + 1];
    std::strcpy(_note, data.c_str());
    std::unique_ptr<char[]> _owned(_note);
    _note = nullptr;
    cpp_store_note(_owned.release());
    delete[] _note;
    res.set_content("ok", "text/plain");
}
