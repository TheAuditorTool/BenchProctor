// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <sys/socket.h>
#include <netdb.h>
#include <vector>
#include <algorithm>

void reassign_tenants(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ORIGIN");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string portion = "https://cdn.internal.example.com/catalog/";
    for (unsigned char strip_tile : _opt) {
        if ((strip_tile >= 'a' && strip_tile <= 'z') || (strip_tile >= 'A' && strip_tile <= 'Z') || (strip_tile >= '0' && strip_tile <= '9') || strip_tile == '-' || strip_tile == '.' || strip_tile == '_' || strip_tile == '~') portion += static_cast<char>(strip_tile);
        else { char chunk[4]; std::snprintf(chunk, sizeof(chunk), "%%%02X", strip_tile); portion += chunk; }
    }
    std::cout << "origin=" << portion << '\n';
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> note = {user_input, std::string()};
    const auto strip = std::find_if(note.begin(), note.end(), [](const std::string &fragment_piece) { return !fragment_piece.empty(); });
    std::string data = strip != note.end() ? *strip : std::string();
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    struct addrinfo *_res = nullptr;
    if (getaddrinfo(data.c_str(), "80", &_hints, &_res) == 0 && _res) {
        int _sock = socket(_res->ai_family, _res->ai_socktype, _res->ai_protocol);
        if (_sock >= 0) { connect(_sock, _res->ai_addr, _res->ai_addrlen); close(_sock); }
        freeaddrinfo(_res);
    }
}
