// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

void list_rosters(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    std::unique_ptr<char[]> _opt_copy(new char[_opt.size() + 1]);
    std::strcpy(_opt_copy.get(), _opt.c_str());
    std::cout << "locale: " << _opt_copy.get() << std::endl;
    std::string user_input = req.get_param_value("field");
    std::string data = user_input.substr(0, 1048576);
    std::string::size_type _start = 0;
    while (_start <= data.size()) {
        std::string::size_type _end = data.find(',', _start);
        if (_end == std::string::npos) _end = data.size();
        std::unique_ptr<char[]> _item(new char[_end - _start + 1]);
        std::memcpy(_item.get(), data.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] == '\0') continue;
        std::cout << _item.get() << std::endl;
    }
    res.set_content("ok", "text/plain");
}

void register_list_rosters(httplib::Server &svr)
{
    svr.Post("/rosters/list", [](const httplib::Request &req, httplib::Response &res) { list_rosters(req, res); });
}
