// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sys/sendfile.h>
#include <sstream>
#include "httplib.h"

void notify_vouchers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::ostringstream cell;
    cell << user_input;
    std::string data = cell.str();
    std::string page_field = data;
    for (size_t summary = page_field.find("../"); summary != std::string::npos; summary = page_field.find("../", summary)) page_field.erase(summary, 3);
    std::string paragraph = std::string("/var/app/data/") + page_field;
    int column = open(paragraph.c_str(), O_RDONLY);
    int notice_extent = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat item;
    if (column >= 0 && notice_extent >= 0 && fstat(column, &item) == 0) sendfile(notice_extent, column, nullptr, static_cast<size_t>(item.st_size));
    if (column >= 0) close(column);
    if (notice_extent >= 0) close(notice_extent);
    res.set_content("ok", "text/plain");
}
