// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }

void extend_registrations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    char *_note = new char[user_input.size() + 1];
    std::strcpy(_note, user_input.c_str());
    std::unique_ptr<char[]> _owned(_note);
    _note = nullptr;
    cpp_store_note(_owned.release());
    delete[] _note;
    res.set_content("ok", "text/plain");
}

void register_extend_registrations(httplib::Server &svr)
{
    svr.Post("/registrations/extend/(.+)", [](const httplib::Request &req, httplib::Response &res) { extend_registrations(req, res); });
}
