// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void reassign_carriers(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int snapshot = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(snapshot > 0 ? static_cast<std::string::size_type>(snapshot) : 0, '\0');
    if (snapshot > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::cout << "Set-Cookie: __Host-session=" << _ckval << "; Secure; HttpOnly; SameSite=Strict; Path=/\r\n";
    std::cout << "Content-Type: text/plain\r\n\r\n";
}

int main(int argc, char **argv)
{
    reassign_carriers(argc, argv);
    return 0;
}
