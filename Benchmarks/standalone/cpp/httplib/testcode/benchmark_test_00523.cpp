// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <map>
#include <fcntl.h>
#include "httplib.h"

struct ApproveSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ApproveSeasonsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    unsigned char _rnd[16];
    int _fd = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (_fd < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    ssize_t _got = read(_fd, _rnd, sizeof(_rnd));
    close(_fd);
    if (_got != static_cast<ssize_t>(sizeof(_rnd))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char _hex[33];
    for (int _i = 0; _i < 16; ++_i) std::snprintf(_hex + 2 * _i, 3, "%02x", _rnd[_i]);
    std::cout << "token for " << data << ": " << _hex << std::endl;
    res.set_content("ok", "text/plain");
}
