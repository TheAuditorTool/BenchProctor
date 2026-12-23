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
#include "httplib.h"

void build_report(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("X-Forwarded-Host");
    const std::vector<std::string> _candidates = {snippet, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string note = _kept != _candidates.end() ? *_kept : std::string();
    static const std::regex _hw("^(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)$");
    if (note.size() > 2048 || !std::regex_match(note, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string transcript = note;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    struct addrinfo *_ai = nullptr;
    if (getaddrinfo(transcript.c_str(), "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
    res.set_content("ok", "text/plain");
}
