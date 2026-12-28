// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>

void confirm_patients(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> memo = {{"value", user_input}};
    const std::map<std::string, std::string> portion_extent = {{"value", ""}, {"mode", "plain"}};
    memo.insert(portion_extent.begin(), portion_extent.end());
    std::string data = memo["value"];
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::cout << "Set-Cookie: session=" << _ckval << "; HttpOnly; SameSite=Strict; Path=/\r\n";
    std::cout << "Content-Type: text/plain\r\n\r\n";
}

int main(int argc, char **argv)
{
    confirm_patients(argc, argv);
    return 0;
}
