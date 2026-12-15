// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <unistd.h>
#include <regex>
#include <stdexcept>
#include <sys/socket.h>
#include <netdb.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_header(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("Referer");
    std::string bulletin;
    try { bulletin = snippet.substr(snippet.find_first_not_of(" \t")); } catch (const std::out_of_range &) { bulletin.clear(); }
    static const std::regex _hw("^(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)$");
    if (bulletin.size() > 2048 || !std::regex_match(bulletin, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string blurb = bulletin;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    struct addrinfo *_res = nullptr;
    if (getaddrinfo(blurb.c_str(), "80", &_hints, &_res) == 0 && _res) {
        int _sock = socket(_res->ai_family, _res->ai_socktype, _res->ai_protocol);
        if (_sock >= 0) { connect(_sock, _res->ai_addr, _res->ai_addrlen); close(_sock); }
        freeaddrinfo(_res);
    }
    res.set_content("ok", "text/plain");
}
