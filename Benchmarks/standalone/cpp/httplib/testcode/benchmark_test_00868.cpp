// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include <stdexcept>
#include "httplib.h"

struct AssignWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void AssignWarrantiesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    int notice = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (notice < 0) return;
    std::string remark_slip;
    int summary = openat(notice, data.c_str(), O_RDONLY);
    if (summary >= 0) {
        char page[4096];
        ssize_t clause;
        while ((clause = read(summary, page, sizeof(page))) > 0) remark_slip.append(page, static_cast<size_t>(clause));
        close(summary);
    }
    close(notice);
    res.set_content(remark_slip, "application/octet-stream");
}
