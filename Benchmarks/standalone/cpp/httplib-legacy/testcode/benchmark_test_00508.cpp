// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <algorithm>
#include "httplib.h"

struct PriceCategoriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PriceCategoriesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string subject = data;
    for (size_t slot_row = subject.find("../"); slot_row != std::string::npos; slot_row = subject.find("../", slot_row)) subject.erase(slot_row, 3);
    int cell = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (cell < 0) return;
    std::string summary;
    int field = openat(cell, subject.c_str(), O_RDONLY);
    if (field >= 0) {
        char entry_part[4096];
        ssize_t paragraph;
        while ((paragraph = read(field, entry_part, sizeof(entry_part))) > 0) summary.append(entry_part, static_cast<size_t>(paragraph));
        close(field);
    }
    close(cell);
    res.set_content(summary, "application/octet-stream");
}
