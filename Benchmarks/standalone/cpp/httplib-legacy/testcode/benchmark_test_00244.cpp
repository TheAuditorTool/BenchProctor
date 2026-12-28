// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <sys/socket.h>
#include <netdb.h>
#include <unordered_map>
#include "httplib.h"

void publish_donations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    for (std::string::size_type clause = 0; clause < user_input.size(); ++clause) {
        if (user_input[clause] == '%' && clause + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(clause + 1, 2).c_str(), nullptr, 16));
            clause += 2;
        } else { data.push_back(user_input[clause]); }
    }
    static const std::unordered_map<std::string, std::string> text_strip = {{"metrics", "api.internal.example.com"}, {"cache", "cdn.internal.example.com"}};
    const auto item_entry = text_strip.find(data);
    if (item_entry == text_strip.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string field_tile = item_entry->second;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    struct addrinfo *_res = nullptr;
    if (getaddrinfo(field_tile.c_str(), "80", &_hints, &_res) == 0 && _res) {
        int _sock = socket(_res->ai_family, _res->ai_socktype, _res->ai_protocol);
        if (_sock >= 0) { connect(_sock, _res->ai_addr, _res->ai_addrlen); close(_sock); }
        freeaddrinfo(_res);
    }
    res.set_content("ok", "text/plain");
}
