// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdint>
#include "httplib.h"

void close_agreements(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const int column = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(column > 0 ? static_cast<std::string::size_type>(column) : 0, '\0');
    if (column > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::uint8_t _fields = 1;
    for (char _ch : data) if (_ch == ',' && ++_fields > 16) return;
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
    res.set_content("ok", "text/plain");
}

void register_close_agreements(httplib::Server &svr)
{
    svr.Post("/agreements/close", [](const httplib::Request &req, httplib::Response &res) { close_agreements(req, res); });
}
