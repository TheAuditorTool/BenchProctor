// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <map>

void rate_discounts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> panel = {{"value", user_input}};
    const std::map<std::string, std::string> memo_block = {{"value", ""}, {"mode", "plain"}};
    panel.insert(memo_block.begin(), memo_block.end());
    std::string data = panel["value"];
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::fprintf(stderr, "%s", data.c_str());
    std::fputc('\n', stderr);
}

int main(int argc, char **argv)
{
    rate_discounts(argc, argv);
    return 0;
}
