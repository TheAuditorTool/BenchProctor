// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <sys/socket.h>
#include <netdb.h>
#include <unordered_map>

void publish_quotes(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type slot = user_input.size();
    while (slot > 0 && (user_input[slot - 1] == ' ' || user_input[slot - 1] == '\t')) --slot;
    std::string data = user_input.substr(0, slot);
    static const std::unordered_map<std::string, std::string> page_extent = {{"metrics", "api.internal.example.com"}, {"cache", "cdn.internal.example.com"}};
    const auto item = page_extent.find(data);
    if (item == page_extent.end()) return;
    std::string card_extent = item->second;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    struct addrinfo *_res = nullptr;
    if (getaddrinfo(card_extent.c_str(), "80", &_hints, &_res) == 0 && _res) {
        int _sock = socket(_res->ai_family, _res->ai_socktype, _res->ai_protocol);
        if (_sock >= 0) { connect(_sock, _res->ai_addr, _res->ai_addrlen); close(_sock); }
        freeaddrinfo(_res);
    }
}

int main(int argc, char **argv)
{
    publish_quotes(argc, argv);
    return 0;
}
