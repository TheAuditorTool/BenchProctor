// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }

void cancel_lessons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    char *_note = new char[data.size() + 1];
    std::strcpy(_note, data.c_str());
    cpp_store_note(_note);
    _note = nullptr;
    delete[] _note;
    res.set_content("ok", "text/plain");
}
