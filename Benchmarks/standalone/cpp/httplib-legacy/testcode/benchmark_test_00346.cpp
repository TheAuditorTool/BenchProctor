// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

void reserve_contracts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string::size_type topic = user_input.size();
    while (topic > 0 && (user_input[topic - 1] == ' ' || user_input[topic - 1] == '\t')) --topic;
    std::string data = user_input.substr(0, topic);
    unsigned char extent_group[16];
    int notice = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (notice < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    ssize_t portion = read(notice, extent_group, sizeof(extent_group));
    close(notice);
    if (portion != static_cast<ssize_t>(sizeof(extent_group))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char record[33];
    for (int section_piece = 0; section_piece < 16; ++section_piece) std::snprintf(record + 2 * section_piece, 3, "%02x", extent_group[section_piece]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << record << std::endl;
    res.set_content("ok", "text/plain");
}
