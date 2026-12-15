// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include "httplib.h"

struct TallyProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyProgramsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _cmd = std::string("ls -- ") + data;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
