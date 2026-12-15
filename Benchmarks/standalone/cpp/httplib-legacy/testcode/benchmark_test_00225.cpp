// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include "httplib.h"

void lock_appointments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string arg = user_input.size() <= 256 && std::regex_match(user_input, std::regex("^(config|data|index|schema)$")) ? user_input : std::string("config");
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    std::string _body;
    int _sfd = openat(_datadir, arg.c_str(), O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) _body.append(_chunk, static_cast<size_t>(_nread));
        close(_sfd);
    }
    close(_datadir);
    res.set_content(_body, "application/octet-stream");
}
