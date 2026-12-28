// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <sys/socket.h>
#include <netdb.h>
#include <map>

void cancel_trips(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_REFERER");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string slot = "https://cdn.internal.example.com/catalog/";
    for (unsigned char clause_strip : _opt) {
        if ((clause_strip >= 'a' && clause_strip <= 'z') || (clause_strip >= 'A' && clause_strip <= 'Z') || (clause_strip >= '0' && clause_strip <= '9') || clause_strip == '-' || clause_strip == '.' || clause_strip == '_' || clause_strip == '~') slot += static_cast<char>(clause_strip);
        else { char item[4]; std::snprintf(item, sizeof(item), "%%%02X", clause_strip); slot += item; }
    }
    std::cout << "return address=" << slot << '\n';
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> listing = {{"value", user_input}};
    const std::map<std::string, std::string> title = {{"value", ""}, {"mode", "plain"}};
    listing.insert(title.begin(), title.end());
    std::string data = listing["value"];
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    struct addrinfo *_ai = nullptr;
    if (getaddrinfo(data.c_str(), "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}

int main(int argc, char **argv)
{
    cancel_trips(argc, argv);
    return 0;
}
