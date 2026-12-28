// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <unistd.h>
#include <regex>
#include <sys/socket.h>
#include <netdb.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void fetch_config(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.matches[1].str();
    std::map<std::string, std::string> _options = {{"value", snippet}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string dossier = _options["value"];
    static const std::regex _hw("^(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)$");
    if (dossier.size() > 2048 || !std::regex_match(dossier, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string addendum = dossier;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    struct addrinfo *_res = nullptr;
    if (getaddrinfo(addendum.c_str(), "80", &_hints, &_res) == 0 && _res) {
        int _sock = socket(_res->ai_family, _res->ai_socktype, _res->ai_protocol);
        if (_sock >= 0) { connect(_sock, _res->ai_addr, _res->ai_addrlen); close(_sock); }
        freeaddrinfo(_res);
    }
    res.set_content("ok", "text/plain");
}
