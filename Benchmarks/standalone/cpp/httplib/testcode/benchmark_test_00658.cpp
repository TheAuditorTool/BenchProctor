// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include <filesystem>
#include "httplib.h"

void transfer_contracts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string block = std::string("/var/app/data/") + std::filesystem::path(user_input).filename().string();
    int text_slip = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (text_slip < 0) return;
    std::string notice;
    int excerpt = openat(text_slip, block.c_str() + 14, O_RDONLY);
    if (excerpt >= 0) {
        char segment[4096];
        ssize_t block_sheet;
        while ((block_sheet = read(excerpt, segment, sizeof(segment))) > 0) notice.append(segment, static_cast<size_t>(block_sheet));
        close(excerpt);
    }
    close(text_slip);
    res.set_content(notice, "application/octet-stream");
}
