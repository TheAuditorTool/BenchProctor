// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>
#include <fcntl.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void verify_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_param_value("id");
    std::string addendum;
    for (std::string::size_type _i = 0; _i < note.size(); ++_i) {
        if (note[_i] == '%' && _i + 2 < note.size()) {
            addendum.push_back((char)std::strtol(note.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { addendum.push_back(note[_i]); }
    }
    std::string dossier = addendum.size() <= 256 && std::regex_match(addendum, std::regex("^(config|data|index|schema)$")) ? addendum : std::string("config");
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    std::string _body;
    int _sfd = openat(_datadir, dossier.c_str(), O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) _body.append(_chunk, static_cast<size_t>(_nread));
        close(_sfd);
    }
    close(_datadir);
    res.set_content(_body, "application/octet-stream");
}
