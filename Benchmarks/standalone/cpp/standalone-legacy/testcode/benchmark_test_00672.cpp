// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void close_positions(int, char **)
{
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    std::string _opt = _opt_env ? _opt_env : "";
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    std::cout << "Set-Cookie: __Secure-format=" << _opt << "; Secure; HttpOnly; SameSite=Strict; Path=/\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string _ckval = user_input;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::cout << "Set-Cookie: __Secure-session=" << _ckval << "; Secure; HttpOnly; SameSite=Strict; Path=/\r\n";
    std::cout << "Content-Type: text/plain\r\n\r\n";
}
