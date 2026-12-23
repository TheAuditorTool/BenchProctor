// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <unistd.h>
#include <sys/socket.h>
#include <netdb.h>
#include <unordered_map>
#include "httplib.h"

void list_fleets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string::size_type row = user_input.size();
    while (row > 0 && (user_input[row - 1] == ' ' || user_input[row - 1] == '\t')) --row;
    std::string data = user_input.substr(0, row);
    static const std::unordered_map<std::string, std::string> segment_block = {{"metrics", "api.internal.example.com"}, {"cache", "cdn.internal.example.com"}};
    const auto heading = segment_block.find(data);
    if (heading == segment_block.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string outline = heading->second;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    struct addrinfo *_ai = nullptr;
    if (getaddrinfo(outline.c_str(), "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
    res.set_content("ok", "text/plain");
}
