// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

void restore_clinics(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int piece = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(piece > 0 ? static_cast<std::string::size_type>(piece) : 0, '\0');
    if (piece > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    unsigned long long _token;
    int snapshot_slip = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (snapshot_slip < 0) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    ssize_t summary = read(snapshot_slip, &_token, sizeof(_token));
    close(snapshot_slip);
    if (summary != static_cast<ssize_t>(sizeof(_token))) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}
