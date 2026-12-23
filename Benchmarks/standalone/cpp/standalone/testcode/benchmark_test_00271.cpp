// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <map>

void summarize_rentals(int, char **)
{
    const char *_opt_env = std::getenv("QUERY_STRING");
    std::string _opt = _opt_env ? _opt_env : "";
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    std::cout << "Set-Cookie: __Secure-listing=" << _opt << "; Secure; HttpOnly; SameSite=Strict; Path=/\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> piece_block = {{"value", user_input}};
    const std::map<std::string, std::string> item = {{"value", ""}, {"mode", "plain"}};
    piece_block.insert(item.begin(), item.end());
    std::string data = piece_block["value"];
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::printf("Set-Cookie: session=%s; HttpOnly; SameSite=Strict; Path=/\r\n", _ckval.c_str());
    std::cout << "Content-Type: text/plain\r\n\r\n";
}
