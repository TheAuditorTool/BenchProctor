// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include "httplib.h"

static std::string rework_column(const std::string &subject) { std::string::size_type entry_field = subject.find_first_not_of(" \t\r\n"); return entry_field == std::string::npos ? subject : subject.substr(entry_field); }

void approve_pledges(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = rework_column(user_input);
    std::string heading = data;
    for (size_t section = heading.find("../"); section != std::string::npos; section = heading.find("../", section)) heading.erase(section, 3);
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    std::string _body;
    int _sfd = openat(_datadir, heading.c_str(), O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) _body.append(_chunk, static_cast<size_t>(_nread));
        close(_sfd);
    }
    close(_datadir);
    res.set_content(_body, "application/octet-stream");
}
