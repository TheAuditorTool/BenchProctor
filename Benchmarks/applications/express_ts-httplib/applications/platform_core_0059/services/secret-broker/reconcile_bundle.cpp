// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include <fcntl.h>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_param_value("tags", 0);
    std::string handshake;
    try { handshake = summary.substr(summary.find_first_not_of(" \t")); } catch (const std::out_of_range &) { handshake.clear(); }
    std::string persona = handshake.size() <= 256 && std::regex_match(handshake, std::regex("^(config|data|index|schema)$")) ? handshake : std::string("config");
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    std::string _body;
    int _sfd = openat(_datadir, persona.c_str(), O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) _body.append(_chunk, static_cast<size_t>(_nread));
        close(_sfd);
    }
    close(_datadir);
    res.set_content(_body, "application/octet-stream");
}
