// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

void hold_patients(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string::size_type content = 1048576;
    auto item_block = [content](const std::string &notice_piece) { return notice_piece.size() > content ? notice_piece.substr(0, content) : notice_piece; };
    std::string data = item_block(user_input);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::unique_ptr<char[]> note_entry(_p);
    _p = nullptr;
    std::cout << note_entry.get() << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
