// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }
struct Payload { std::string value; };

void rank_positions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    Payload _pd{user_input};
    std::string data = _pd.value;
    char *_note = new char[data.size() + 1];
    std::strcpy(_note, data.c_str());
    cpp_store_note(_note);
    res.set_content("ok", "text/plain");
}
