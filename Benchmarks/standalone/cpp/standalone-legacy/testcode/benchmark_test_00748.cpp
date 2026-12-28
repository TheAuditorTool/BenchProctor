// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void assign_expenses(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    std::string _opt = _opt_env ? _opt_env : "";
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    std::cout << "Set-Cookie: __Host-format=" << _opt << "; Secure; HttpOnly; SameSite=Strict; Path=/\r\n";
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fputs((std::string("Set-Cookie: __Host-session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/\r\n").c_str(), stdout);
    std::cout << "Content-Type: text/plain\r\n\r\n";
}

int main(int argc, char **argv)
{
    assign_expenses(argc, argv);
    return 0;
}
