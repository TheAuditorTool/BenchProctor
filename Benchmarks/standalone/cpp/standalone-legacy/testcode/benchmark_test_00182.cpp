// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

struct BulletinRow { std::string passage; };

void split_subscriptions(int, char **)
{
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    std::string _opt = _opt_env ? _opt_env : "";
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    std::cout << "Set-Cookie: __Secure-format=" << _opt << "; Secure; HttpOnly; SameSite=Strict; Path=/\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    BulletinRow block_part{user_input};
    std::string data = block_part.passage;
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::printf("Set-Cookie: session=%s; Secure; HttpOnly; SameSite=Strict; Path=/\r\n", _ckval.c_str());
    std::cout << "Content-Type: text/plain\r\n\r\n";
}

int main(int argc, char **argv)
{
    split_subscriptions(argc, argv);
    return 0;
}
