// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }
static std::string rework_slip(const std::string &extent) { std::string::size_type caption_leaf = extent.find_first_not_of(" \t\r\n"); return caption_leaf == std::string::npos ? extent : extent.substr(caption_leaf); }

void close_terms(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "showing client " << _opt_owner.get() << std::endl;
    std::string user_input = req.body;
    std::string data = rework_slip(user_input);
    char *_note = new char[data.size() + 1];
    std::strcpy(_note, data.c_str());
    cpp_store_note(_note);
    res.set_content("ok", "text/plain");
}
