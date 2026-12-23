// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }

void reassign_assets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::map<std::string, std::string> draft = {{"value", user_input}};
    const std::map<std::string, std::string> excerpt_column = {{"value", ""}, {"mode", "plain"}};
    draft.insert(excerpt_column.begin(), excerpt_column.end());
    std::string data = draft["value"];
    char *_note = new char[data.size() + 1];
    std::strcpy(_note, data.c_str());
    cpp_store_note(_note);
    res.set_content("ok", "text/plain");
}
