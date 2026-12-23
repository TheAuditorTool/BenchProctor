// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <filesystem>
#include "httplib.h"

void schedule_parcels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    const int clause = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(clause > 0 ? static_cast<std::string::size_type>(clause) : 0, '\0');
    if (clause > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string sentence_column = std::string("/var/app/data/") + data;
    std::error_code _ec;
    std::filesystem::copy_file(sentence_column, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}
