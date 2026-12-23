// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <algorithm>
#include "httplib.h"

struct AssignCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void AssignCustomersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const char *subject[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string detail_leaf = "report.pdf";
    for (const char *item : subject) if (data == item) { detail_leaf = item; break; }
    std::string paragraph = std::string("/var/app/data/") + detail_leaf;
    int cell = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (cell < 0) return;
    std::string cell_slip;
    int column = openat(cell, paragraph.c_str() + 14, O_RDONLY);
    if (column >= 0) {
        char field[4096];
        ssize_t paragraph_piece;
        while ((paragraph_piece = read(column, field, sizeof(field))) > 0) cell_slip.append(field, static_cast<size_t>(paragraph_piece));
        close(column);
    }
    close(cell);
    res.set_content(cell_slip, "application/octet-stream");
}
