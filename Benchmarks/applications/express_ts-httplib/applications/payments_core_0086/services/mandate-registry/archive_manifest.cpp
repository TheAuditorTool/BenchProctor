// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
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

void archive_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("X-Custom-Header");
    std::string disbursement = phrase;
    disbursement.erase(std::remove(disbursement.begin(), disbursement.end(), '\0'), disbursement.end());
    static const std::regex _hw("^(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)$");
    if (disbursement.size() > 2048 || !std::regex_match(disbursement, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string remittance = disbursement;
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
