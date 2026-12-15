// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include <functional>
#include "httplib.h"

void price_workorders(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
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

void register_price_workorders(httplib::Server &svr)
{
    svr.Post("/workorders/price", [](const httplib::Request &req, httplib::Response &res) { price_workorders(req, res); });
}
