// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <map>
#include "httplib.h"

void close_timesheets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    const std::string _opt = req.get_param_value("lang");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "locale: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *page = static_cast<char *>(std::realloc(_p, _keep));
    if (page == nullptr) { std::free(_p); return; }
    std::cout.write(page, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(page);
    res.set_content("ok", "text/plain");
}

void register_close_timesheets(httplib::Server &svr)
{
    svr.Post("/timesheets/close", [](const httplib::Request &req, httplib::Response &res) { close_timesheets(req, res); });
}
