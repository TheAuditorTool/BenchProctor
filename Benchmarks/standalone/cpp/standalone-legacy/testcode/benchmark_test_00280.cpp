// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

struct BulletinExtent { std::string snapshot; };

void unlock_assets(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    BulletinExtent record_strip{user_input};
    std::string data = record_strip.snapshot;
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::printf("Set-Cookie: __Secure-session=%s; Secure; HttpOnly; SameSite=Strict; Path=/\r\n", _ckval.c_str());
    std::cout << "Content-Type: text/plain\r\n\r\n";
}

int main(int argc, char **argv)
{
    unlock_assets(argc, argv);
    return 0;
}
