// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void update_lessons(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "sort order: " << _opt_text << std::endl;
    std::string user_input = req.get_param_value("field");
    std::string::size_type sample = user_input.size();
    while (sample > 0 && (user_input[sample - 1] == ' ' || user_input[sample - 1] == '\t')) --sample;
    std::string data = user_input.substr(0, sample);
    char *_dst = new char[16];
    std::string::size_type chunk_group = data.copy(_dst, 15);
    _dst[chunk_group] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
