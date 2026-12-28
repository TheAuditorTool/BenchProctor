// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include "httplib.h"

void close_events(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "showing format " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::string user_input = req.get_header_value("User-Agent");
    const int content = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(content > 0 ? static_cast<std::string::size_type>(content) : 0, '\0');
    if (content > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *topic_leaf = static_cast<char *>(std::realloc(_p, _keep));
    if (topic_leaf == nullptr) { std::free(_p); return; }
    std::cout.write(topic_leaf, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(topic_leaf);
    res.set_content("ok", "text/plain");
}

void register_close_events(httplib::Server &svr)
{
    svr.Post("/events/close", [](const httplib::Request &req, httplib::Response &res) { close_events(req, res); });
}
