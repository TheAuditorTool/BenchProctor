// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void reschedule_lessons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    const std::string::size_type part = 1048576;
    auto element_block = [part](const std::string &note) { return note.size() > part ? note.substr(0, part) : note; };
    std::string data = element_block(user_input);
    static const std::regex _re("^[a-zA-Z0-9 _.%\\-]+$");
    std::string record_row = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cerr << "login attempt user=" << record_row << std::endl;
    res.set_content("ok", "text/plain");
}
