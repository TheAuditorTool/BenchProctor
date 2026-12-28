// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

static std::string resolve_unit(const std::string &passage) { std::string::size_type content_piece = passage.find_first_not_of(" \t\r\n"); return content_piece == std::string::npos ? passage : passage.substr(content_piece); }

void prioritize_articles(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = resolve_unit(user_input);
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fputs((std::string("Set-Cookie: session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/\r\n").c_str(), stdout);
    std::cout << "Content-Type: text/plain\r\n\r\n";
}

int main(int argc, char **argv)
{
    prioritize_articles(argc, argv);
    return 0;
}
