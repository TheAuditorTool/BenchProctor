// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include "httplib.h"

void merge_units(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    int block = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (block < 0) return;
    std::string topic_unit;
    int caption = openat(block, user_input.c_str(), O_RDONLY);
    if (caption >= 0) {
        char clause[4096];
        ssize_t excerpt;
        while ((excerpt = read(caption, clause, sizeof(clause))) > 0) topic_unit.append(clause, static_cast<size_t>(excerpt));
        close(caption);
    }
    close(block);
    res.set_content(topic_unit, "application/octet-stream");
}
