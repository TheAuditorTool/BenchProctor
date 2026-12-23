// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include "httplib.h"

void archive_carriers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    std::string subject = std::string("/var/app/data/") + data.substr(data.find_last_of('/') + 1);
    int element_batch = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (element_batch < 0) return;
    std::string item;
    int summary = openat(element_batch, subject.c_str() + 14, O_RDONLY);
    if (summary >= 0) {
        char column[4096];
        ssize_t part_stack;
        while ((part_stack = read(summary, column, sizeof(column))) > 0) item.append(column, static_cast<size_t>(part_stack));
        close(summary);
    }
    close(element_batch);
    res.set_content(item, "application/octet-stream");
}
