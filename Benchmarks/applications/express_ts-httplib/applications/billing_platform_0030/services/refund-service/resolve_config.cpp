// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <regex>
#include <sys/socket.h>
#include <netdb.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void resolve_config(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.matches[1].str();
    std::string arrears;
    for (std::string::size_type _i = 0; _i < snippet.size(); ++_i) {
        if (snippet[_i] == '%' && _i + 2 < snippet.size()) {
            arrears.push_back((char)std::strtol(snippet.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { arrears.push_back(snippet[_i]); }
    }
    static const std::regex _hw("^(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)$");
    if (arrears.size() > 2048 || !std::regex_match(arrears, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string remittance = arrears;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    struct addrinfo *_ai = nullptr;
    if (getaddrinfo(remittance.c_str(), "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
    res.set_content("ok", "text/plain");
}
