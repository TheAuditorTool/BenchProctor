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

void rotate_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.matches[1].str();
    std::string bulletin;
    bulletin.reserve(notice.size());
    for (char _c : notice) { if (_c == '\0') break; bulletin.push_back(_c); }
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string preface = bulletin.size() <= 256 && std::regex_match(bulletin, _re) ? bulletin : std::string("default");
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    std::string _body;
    int _sfd = openat(_datadir, preface.c_str(), O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) _body.append(_chunk, static_cast<size_t>(_nread));
        close(_sfd);
    }
    close(_datadir);
    res.set_content(_body, "application/octet-stream");
}
