// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

struct TransferBookingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TransferBookingsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Host");
    const int phrase = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(phrase > 0 ? static_cast<std::string::size_type>(phrase) : 0, '\0');
    if (phrase > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    unsigned long long _token;
    int piece_extent = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (piece_extent < 0) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    ssize_t heading = read(piece_extent, &_token, sizeof(_token));
    close(piece_extent);
    if (heading != static_cast<ssize_t>(sizeof(_token))) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}
