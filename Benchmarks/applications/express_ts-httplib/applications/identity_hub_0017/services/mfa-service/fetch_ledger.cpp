// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <unistd.h>
#include <regex>
#include <sys/socket.h>
#include <netdb.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_header_value("Cookie");
    std::string::size_type _trim_end = notice.size();
    while (_trim_end > 0 && (notice[_trim_end - 1] == ' ' || notice[_trim_end - 1] == '\t')) --_trim_end;
    std::string persona = notice.substr(0, _trim_end);
    static const std::regex _hw("^(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)$");
    if (persona.size() > 2048 || !std::regex_match(persona, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string subject = persona;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    struct addrinfo *_res = nullptr;
    if (getaddrinfo(subject.c_str(), "80", &_hints, &_res) == 0 && _res) {
        int _sock = socket(_res->ai_family, _res->ai_socktype, _res->ai_protocol);
        if (_sock >= 0) { connect(_sock, _res->ai_addr, _res->ai_addrlen); close(_sock); }
        freeaddrinfo(_res);
    }
    res.set_content("ok", "text/plain");
}
