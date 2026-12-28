// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <map>

void reassign_pledges(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> quote = {{"value", user_input}};
    const std::map<std::string, std::string> column_part = {{"value", ""}, {"mode", "plain"}};
    quote.insert(column_part.begin(), column_part.end());
    std::string data = quote["value"];
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::fprintf(stderr, data.c_str());
    std::fputc('\n', stderr);
}

int main(int argc, char **argv)
{
    reassign_pledges(argc, argv);
    return 0;
}
