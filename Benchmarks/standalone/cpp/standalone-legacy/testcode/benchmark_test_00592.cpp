// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void create_proposals(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type slot = 1048576;
    auto sample_sheet = [slot](const std::string &excerpt) { return excerpt.size() > slot ? excerpt.substr(0, slot) : excerpt; };
    std::string data = sample_sheet(user_input);
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fputs((std::string("Set-Cookie: session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/\r\n").c_str(), stdout);
    std::cout << "Content-Type: text/plain\r\n\r\n";
}

int main(int argc, char **argv)
{
    create_proposals(argc, argv);
    return 0;
}
