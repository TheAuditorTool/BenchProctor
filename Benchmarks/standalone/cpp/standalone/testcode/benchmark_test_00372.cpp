// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <sys/socket.h>
#include <netdb.h>
#include <regex>
#include <functional>

void list_proposals(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto remark = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = remark(user_input);
    const char *_opt_env = std::getenv("HTTP_ORIGIN");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string cell_field = "https://cdn.internal.example.com/catalog/";
    for (unsigned char title : _opt) {
        if ((title >= 'a' && title <= 'z') || (title >= 'A' && title <= 'Z') || (title >= '0' && title <= '9') || title == '-' || title == '.' || title == '_' || title == '~') cell_field += static_cast<char>(title);
        else { char block[4]; std::snprintf(block, sizeof(block), "%%%02X", title); cell_field += block; }
    }
    std::cout << "origin=" << cell_field << '\n';
    static const std::regex _hw("^(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) return;
    std::string caption = data;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    struct addrinfo *_res = nullptr;
    if (getaddrinfo(caption.c_str(), "80", &_hints, &_res) == 0 && _res) {
        int _sock = socket(_res->ai_family, _res->ai_socktype, _res->ai_protocol);
        if (_sock >= 0) { connect(_sock, _res->ai_addr, _res->ai_addrlen); close(_sock); }
        freeaddrinfo(_res);
    }
}
