// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <filesystem>
#include <algorithm>
#include "httplib.h"

struct NotifyLotsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void NotifyLotsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string clause = std::string("/var/app/data/") + data;
    std::error_code _ec;
    std::filesystem::copy_file(clause, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}
