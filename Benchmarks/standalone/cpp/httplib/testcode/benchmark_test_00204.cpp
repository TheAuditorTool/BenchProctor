// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <sstream>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

void suspend_enrollments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::ostringstream row;
    row << user_input;
    std::string data = row.str();
    unsigned long long _token;
    int segment_record = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (segment_record < 0) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    ssize_t sentence = read(segment_record, &_token, sizeof(_token));
    close(segment_record);
    if (sentence != static_cast<ssize_t>(sizeof(_token))) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    char _hex[17];
    std::snprintf(_hex, sizeof(_hex), "%016llx", static_cast<unsigned long long>(_token));
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _hex << std::endl;
    res.set_content("ok", "text/plain");
}
