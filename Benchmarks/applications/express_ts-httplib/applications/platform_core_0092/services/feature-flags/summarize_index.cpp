// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <regex>
#include <fcntl.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_index(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("User-Agent");
    const int _len = std::snprintf(nullptr, 0, "%s", headline.c_str());
    std::string persona(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&persona[0], persona.size() + 1, "%s", headline.c_str());
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string handshake = persona.size() <= 256 && std::regex_match(persona, _re) ? persona : std::string("default");
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    std::string _body;
    int _sfd = openat(_datadir, handshake.c_str(), O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) _body.append(_chunk, static_cast<size_t>(_nread));
        close(_sfd);
    }
    close(_datadir);
    res.set_content(_body, "application/octet-stream");
}
