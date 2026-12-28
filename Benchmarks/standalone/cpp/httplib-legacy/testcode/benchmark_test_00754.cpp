// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <sstream>
#include <memory>
#include "httplib.h"

void close_addresses(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "client=" << _opt_owner.get() << '\n';
    std::string user_input = req.get_param_value("field");
    std::ostringstream tile_batch;
    tile_batch << user_input;
    std::string data = tile_batch.str();
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char *section_entry = _p;
    _p = nullptr;
    char _first = section_entry[0];
    delete[] section_entry;
    std::cout << _first << std::endl;
    res.set_content("ok", "text/plain");
}
