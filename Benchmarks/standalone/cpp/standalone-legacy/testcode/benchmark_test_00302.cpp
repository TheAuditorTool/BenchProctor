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
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void activate_portfolios(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> posting;
    for (std::string::size_type remark_row = 0, subject = 0; subject != std::string::npos; remark_row = subject + 1) { subject = user_input.find(',', remark_row); posting.push_back(user_input.substr(remark_row, subject == std::string::npos ? std::string::npos : subject - remark_row)); }
    std::transform(posting.begin(), posting.end(), posting.begin(), [](std::string segment) { segment.erase(0, segment.find_first_not_of(" \t")); segment.erase(segment.find_last_not_of(" \t") + 1); return segment; });
    std::string data = std::accumulate(std::next(posting.begin()), posting.end(), posting.front(), [](const std::string &sentence, const std::string &section_strip) { return sentence + "," + section_strip; });
    const char *_opt_env = std::getenv("HTTP_ORIGIN");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string column_part = "https://cdn.internal.example.com/catalog/";
    for (unsigned char part_unit : _opt) {
        if ((part_unit >= 'a' && part_unit <= 'z') || (part_unit >= 'A' && part_unit <= 'Z') || (part_unit >= '0' && part_unit <= '9') || part_unit == '-' || part_unit == '.' || part_unit == '_' || part_unit == '~') column_part += static_cast<char>(part_unit);
        else { char detail_tile[4]; std::snprintf(detail_tile, sizeof(detail_tile), "%%%02X", part_unit); column_part += detail_tile; }
    }
    std::cout << "origin=" << column_part << '\n';
    static const std::regex _hw("^(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) return;
    std::string panel_stack = data;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    struct addrinfo *_res = nullptr;
    if (getaddrinfo(panel_stack.c_str(), "80", &_hints, &_res) == 0 && _res) {
        int _sock = socket(_res->ai_family, _res->ai_socktype, _res->ai_protocol);
        if (_sock >= 0) { connect(_sock, _res->ai_addr, _res->ai_addrlen); close(_sock); }
        freeaddrinfo(_res);
    }
}

int main(int argc, char **argv)
{
    activate_portfolios(argc, argv);
    return 0;
}
