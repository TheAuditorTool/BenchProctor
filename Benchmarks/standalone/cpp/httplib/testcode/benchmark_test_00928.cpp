// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }

void batch_loans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const std::string _opt = req.get_param_value("view");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "view: " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    char *_note = new char[user_input.size() + 1];
    std::strcpy(_note, user_input.c_str());
    cpp_store_note(_note);
    delete[] _note;
    res.set_content("ok", "text/plain");
}

void register_batch_loans(httplib::Server &svr)
{
    svr.Post("/loans/batch/(.+)", [](const httplib::Request &req, httplib::Response &res) { batch_loans(req, res); });
}
