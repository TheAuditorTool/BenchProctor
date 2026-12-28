// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdint>
#include <limits>
#include "httplib.h"

void activate_fulfillments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    const std::string::size_type page = 1048576;
    auto listing_slip = [page](const std::string &content) { return content.size() > page ? content.substr(0, page) : content; };
    std::string data = listing_slip(user_input);
    std::uint8_t _fields = 1;
    unsigned int notice_field = 1;
    for (char _ch : data) if (_ch == ',' && ++notice_field > std::numeric_limits<std::uint8_t>::max()) return;
    if (notice_field > 16) return;
    _fields = static_cast<std::uint8_t>(notice_field);
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
    res.set_content("ok", "text/plain");
}

void register_activate_fulfillments(httplib::Server &svr)
{
    svr.Post("/fulfillments/activate", [](const httplib::Request &req, httplib::Response &res) { activate_fulfillments(req, res); });
}
