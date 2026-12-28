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
#include <map>

void schedule_surveys(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_REFERER");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string title = "https://cdn.internal.example.com/catalog/";
    for (unsigned char column_slip : _opt) {
        if ((column_slip >= 'a' && column_slip <= 'z') || (column_slip >= 'A' && column_slip <= 'Z') || (column_slip >= '0' && column_slip <= '9') || column_slip == '-' || column_slip == '.' || column_slip == '_' || column_slip == '~') title += static_cast<char>(column_slip);
        else { char quote_card[4]; std::snprintf(quote_card, sizeof(quote_card), "%%%02X", column_slip); title += quote_card; }
    }
    std::cout << "return address=" << title << '\n';
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> slot_tile = {{"value", user_input}};
    const std::map<std::string, std::string> phrase_group = {{"value", ""}, {"mode", "plain"}};
    slot_tile.insert(phrase_group.begin(), phrase_group.end());
    std::string data = slot_tile["value"];
    static const std::regex _hw("^(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) return;
    std::string tile_entry = data;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    struct addrinfo *_ai = nullptr;
    if (getaddrinfo(tile_entry.c_str(), "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
}

int main(int argc, char **argv)
{
    schedule_surveys(argc, argv);
    return 0;
}
