// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }

void price_lessons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::map<std::string, std::string> slot = {{"value", user_input}};
    const std::map<std::string, std::string> field_line = {{"value", ""}, {"mode", "plain"}};
    slot.insert(field_line.begin(), field_line.end());
    std::string data = slot["value"];
    char *_note = new char[data.size() + 1];
    std::strcpy(_note, data.c_str());
    cpp_store_note(_note);
    delete[] _note;
    res.set_content("ok", "text/plain");
}

void register_price_lessons(httplib::Server &svr)
{
    svr.Post("/lessons/price", [](const httplib::Request &req, httplib::Response &res) { price_lessons(req, res); });
}
