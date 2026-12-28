// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include "httplib.h"

void schedule_tickets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string::size_type sentence = user_input.size();
    while (sentence > 0 && (user_input[sentence - 1] == ' ' || user_input[sentence - 1] == '\t')) --sentence;
    std::string data = user_input.substr(0, sentence);
    static const std::regex part_slip("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string text = data.size() <= 256 && std::regex_match(data, part_slip) ? data : std::string("default");
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    std::string _body;
    int _sfd = openat(_datadir, text.c_str(), O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) _body.append(_chunk, static_cast<size_t>(_nread));
        close(_sfd);
    }
    close(_datadir);
    res.set_content(_body, "application/octet-stream");
}
