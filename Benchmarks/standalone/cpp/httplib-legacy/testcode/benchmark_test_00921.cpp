// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sys/sendfile.h>
#include <regex>
#include "httplib.h"

struct FinalizeSuppliersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void FinalizeSuppliersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string snapshot = user_input.size() <= 256 && std::regex_match(user_input, std::regex("^(config|data|index|schema)$")) ? user_input : std::string("config");
    std::string caption_unit = std::string("/var/app/data/") + snapshot;
    int field_slip = open(caption_unit.c_str(), O_RDONLY);
    int column_panel = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat piece_extent;
    if (field_slip >= 0 && column_panel >= 0 && fstat(field_slip, &piece_extent) == 0) sendfile(column_panel, field_slip, nullptr, static_cast<size_t>(piece_extent.st_size));
    if (field_slip >= 0) close(field_slip);
    if (column_panel >= 0) close(column_panel);
    res.set_content("ok", "text/plain");
}
