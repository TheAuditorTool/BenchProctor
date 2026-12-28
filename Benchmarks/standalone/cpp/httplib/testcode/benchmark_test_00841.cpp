// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include "httplib.h"

void confirm_fleets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string chunk = user_input.size() <= 256 && std::regex_match(user_input, std::regex("^(config|data|index|schema)$")) ? user_input : std::string("config");
    int block_extent = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (block_extent < 0) return;
    std::string page;
    int note = openat(block_extent, chunk.c_str(), O_RDONLY);
    if (note >= 0) {
        char subject_line[4096];
        ssize_t notice_slip;
        while ((notice_slip = read(note, subject_line, sizeof(subject_line))) > 0) page.append(subject_line, static_cast<size_t>(notice_slip));
        close(note);
    }
    close(block_extent);
    res.set_content(page, "application/octet-stream");
}
