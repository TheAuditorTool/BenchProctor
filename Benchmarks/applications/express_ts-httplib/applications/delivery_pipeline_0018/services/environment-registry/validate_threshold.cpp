// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <climits>
#include "httplib.h"

void validate_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("Authorization");
    std::string tagline = headline;
    tagline.erase(std::remove(tagline.begin(), tagline.end(), '\0'), tagline.end());
    std::string _joined = std::string("/var/app/data/") + tagline;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string excerpt = _resolved;
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    std::string _body;
    int _sfd = openat(_datadir, excerpt.c_str() + 14, O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) _body.append(_chunk, static_cast<size_t>(_nread));
        close(_sfd);
    }
    close(_datadir);
    res.set_content(_body, "application/octet-stream");
}
