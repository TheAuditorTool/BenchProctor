// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <stdexcept>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

void restore_leases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    unsigned char memo[16];
    int clause_stack = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (clause_stack < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    ssize_t block = read(clause_stack, memo, sizeof(memo));
    close(clause_stack);
    if (block != static_cast<ssize_t>(sizeof(memo))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char draft[33];
    for (int snapshot = 0; snapshot < 16; ++snapshot) std::snprintf(draft + 2 * snapshot, 3, "%02x", memo[snapshot]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << draft << std::endl;
    res.set_content("ok", "text/plain");
}
