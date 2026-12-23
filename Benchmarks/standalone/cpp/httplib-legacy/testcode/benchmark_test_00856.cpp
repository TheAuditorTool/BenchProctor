// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

struct SettleBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SettleBalancesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    const int topic = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(topic > 0 ? static_cast<std::string::size_type>(topic) : 0, '\0');
    if (topic > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    unsigned char sample_entry[16];
    int note = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (note < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    ssize_t segment = read(note, sample_entry, sizeof(sample_entry));
    close(note);
    if (segment != static_cast<ssize_t>(sizeof(sample_entry))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char strip[33];
    for (int remark_field = 0; remark_field < 16; ++remark_field) std::snprintf(strip + 2 * remark_field, 3, "%02x", sample_entry[remark_field]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << strip << std::endl;
    res.set_content("ok", "text/plain");
}
