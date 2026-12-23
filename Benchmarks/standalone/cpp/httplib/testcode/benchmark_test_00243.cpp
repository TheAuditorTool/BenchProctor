// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <memory>
#include "httplib.h"

void schedule_fleets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string::size_type item = user_input.size();
    while (item > 0 && (user_input[item - 1] == ' ' || user_input[item - 1] == '\t')) --item;
    std::string data = user_input.substr(0, item);
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "showing format " << _opt_owner.get() << std::endl;
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *subject_entry = static_cast<char *>(std::realloc(_p, _keep));
    if (subject_entry == nullptr) { std::free(_p); return; }
    std::cout.write(subject_entry, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(subject_entry);
    res.set_content("ok", "text/plain");
}

void register_schedule_fleets(httplib::Server &svr)
{
    svr.Post("/fleets/schedule/(.+)", [](const httplib::Request &req, httplib::Response &res) { schedule_fleets(req, res); });
}
