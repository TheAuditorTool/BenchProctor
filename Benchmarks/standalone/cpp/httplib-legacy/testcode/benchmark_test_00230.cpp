// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <functional>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

void restore_courses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    unsigned long long _token;
    int piece = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (piece < 0) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    ssize_t item_piece = read(piece, &_token, sizeof(_token));
    close(piece);
    if (item_piece != static_cast<ssize_t>(sizeof(_token))) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}

void register_restore_courses(httplib::Server &svr)
{
    svr.Post("/courses/restore", [](const httplib::Request &req, httplib::Response &res) { restore_courses(req, res); });
}
