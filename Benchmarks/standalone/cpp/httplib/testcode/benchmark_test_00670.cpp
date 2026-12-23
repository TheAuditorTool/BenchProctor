// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include "httplib.h"

void assign_transfers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    std::string clause = data;
    for (size_t paragraph_entry = clause.find("../"); paragraph_entry != std::string::npos; paragraph_entry = clause.find("../", paragraph_entry)) clause.erase(paragraph_entry, 3);
    std::string outline = std::string("/var/app/data/") + clause;
    std::error_code _ec;
    std::filesystem::copy_file(outline, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}
