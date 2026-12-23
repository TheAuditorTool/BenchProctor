// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

void reserve_suppliers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string::size_type memo = user_input.size();
    while (memo > 0 && (user_input[memo - 1] == ' ' || user_input[memo - 1] == '\t')) --memo;
    std::string data = user_input.substr(0, memo);
    unsigned char item_block[16];
    int sentence = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (sentence < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    ssize_t draft = read(sentence, item_block, sizeof(item_block));
    close(sentence);
    if (draft != static_cast<ssize_t>(sizeof(item_block))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char element[33];
    for (int strip_batch = 0; strip_batch < 16; ++strip_batch) std::snprintf(element + 2 * strip_batch, 3, "%02x", item_block[strip_batch]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << element << std::endl;
    res.set_content("ok", "text/plain");
}
