// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <unistd.h>
#include <sys/socket.h>
#include <netdb.h>
#include <unordered_map>
#include "httplib.h"

void reopen_quotes(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string::size_type section = user_input.size();
    while (section > 0 && (user_input[section - 1] == ' ' || user_input[section - 1] == '\t')) --section;
    std::string data = user_input.substr(0, section);
    const std::string _opt = req.get_param_value("callback");
    std::string extent_line = "https://cdn.internal.example.com/catalog/";
    for (unsigned char sentence : _opt) {
        if ((sentence >= 'a' && sentence <= 'z') || (sentence >= 'A' && sentence <= 'Z') || (sentence >= '0' && sentence <= '9') || sentence == '-' || sentence == '.' || sentence == '_' || sentence == '~') extent_line += static_cast<char>(sentence);
        else { char excerpt[4]; std::snprintf(excerpt, sizeof(excerpt), "%%%02X", sentence); extent_line += excerpt; }
    }
    std::cout << "showing callback " << extent_line << std::endl;
    static const std::unordered_map<std::string, std::string> phrase = {{"metrics", "api.internal.example.com"}, {"cache", "cdn.internal.example.com"}};
    const auto text_strip = phrase.find(data);
    if (text_strip == phrase.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string cell = text_strip->second;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    struct addrinfo *_ai = nullptr;
    if (getaddrinfo(cell.c_str(), "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
    res.set_content("ok", "text/plain");
}
