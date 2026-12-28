// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include <climits>
#include "httplib.h"

static std::string present_field(const std::string &sentence) { std::string::size_type section_entry = sentence.find_first_not_of(" \t\r\n"); return section_entry == std::string::npos ? sentence : sentence.substr(section_entry); }

void extend_vouchers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = present_field(user_input);
    std::string segment = std::string("/var/app/data/") + data;
    char heading_sheet[PATH_MAX];
    if (!realpath(segment.c_str(), heading_sheet)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(heading_sheet).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string item_row = heading_sheet;
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    std::string _body;
    int _sfd = openat(_datadir, item_row.c_str() + 14, O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) _body.append(_chunk, static_cast<size_t>(_nread));
        close(_sfd);
    }
    close(_datadir);
    res.set_content(_body, "application/octet-stream");
}
