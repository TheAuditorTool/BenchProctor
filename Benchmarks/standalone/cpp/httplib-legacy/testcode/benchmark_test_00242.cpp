// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <algorithm>
#include <functional>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

void batch_wishlists(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    unsigned char strip[16];
    int element_batch = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (element_batch < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    ssize_t note = read(element_batch, strip, sizeof(strip));
    close(element_batch);
    if (note != static_cast<ssize_t>(sizeof(strip))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char topic[33];
    for (int notice = 0; notice < 16; ++notice) std::snprintf(topic + 2 * notice, 3, "%02x", strip[notice]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << topic << std::endl;
    res.set_content("ok", "text/plain");
}

void register_batch_wishlists(httplib::Server &svr)
{
    svr.Post("/wishlists/batch", [](const httplib::Request &req, httplib::Response &res) { batch_wishlists(req, res); });
}
