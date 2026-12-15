// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include "httplib.h"

void archive_vouchers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::size_t _fingerprint = std::hash<std::string>{}(user_input);
    std::cout << "digest " << std::hex << _fingerprint << std::dec << std::endl;
    res.set_content("ok", "text/plain");
}

void register_archive_vouchers(httplib::Server &svr)
{
    svr.Post("/vouchers/archive", [](const httplib::Request &req, httplib::Response &res) { archive_vouchers(req, res); });
}
