// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void unlock_reservations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data = cpp_own(user_input);
    unsigned char strip[16];
    int block_unit = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (block_unit < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    ssize_t segment = read(block_unit, strip, sizeof(strip));
    close(block_unit);
    if (segment != static_cast<ssize_t>(sizeof(strip))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char topic[33];
    for (int notice = 0; notice < 16; ++notice) std::snprintf(topic + 2 * notice, 3, "%02x", strip[notice]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << topic << std::endl;
    res.set_content("ok", "text/plain");
}

void register_unlock_reservations(httplib::Server &svr)
{
    svr.Post("/reservations/unlock", [](const httplib::Request &req, httplib::Response &res) { unlock_reservations(req, res); });
}
