// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include <fcntl.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void compact_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_header_value("Accept");
    std::string::size_type _trim_end = notice.size();
    while (_trim_end > 0 && (notice[_trim_end - 1] == ' ' || notice[_trim_end - 1] == '\t')) --_trim_end;
    std::string verdict = notice.substr(0, _trim_end);
    std::string grievance = verdict.size() <= 256 && std::regex_match(verdict, std::regex("^(config|data|index|schema)$")) ? verdict : std::string("config");
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    std::string _body;
    int _sfd = openat(_datadir, grievance.c_str(), O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) _body.append(_chunk, static_cast<size_t>(_nread));
        close(_sfd);
    }
    close(_datadir);
    res.set_content(_body, "application/octet-stream");
}
