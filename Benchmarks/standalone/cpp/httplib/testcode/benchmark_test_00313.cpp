// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <algorithm>
#include <vector>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

void assign_enrollments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    const std::vector<std::string> draft = {user_input, std::string()};
    const auto title_item = std::find_if(draft.begin(), draft.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = title_item != draft.end() ? *title_item : std::string();
    unsigned char element[16];
    int block = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (block < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    ssize_t memo = read(block, element, sizeof(element));
    close(block);
    if (memo != static_cast<ssize_t>(sizeof(element))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char portion_entry[33];
    for (int snapshot = 0; snapshot < 16; ++snapshot) std::snprintf(portion_entry + 2 * snapshot, 3, "%02x", element[snapshot]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << portion_entry << std::endl;
    res.set_content("ok", "text/plain");
}
