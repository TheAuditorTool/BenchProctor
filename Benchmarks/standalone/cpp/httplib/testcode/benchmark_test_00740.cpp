// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <filesystem>
#include <climits>
#include "httplib.h"

void reopen_returns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    const int block = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(block > 0 ? static_cast<std::string::size_type>(block) : 0, '\0');
    if (block > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string card_slip = std::string("/var/app/data/") + data;
    char segment[PATH_MAX];
    if (!realpath(card_slip.c_str(), segment)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(segment).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string outline = segment;
    std::error_code _ec;
    std::filesystem::copy_file(outline, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}
