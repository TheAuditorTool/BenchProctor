// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <map>

void schedule_suppliers(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> clause = {{"value", user_input}};
    const std::map<std::string, std::string> row_leaf = {{"value", ""}, {"mode", "plain"}};
    clause.insert(row_leaf.begin(), row_leaf.end());
    std::string data = clause["value"];
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fputs((std::string("Set-Cookie: __Secure-session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/\r\n").c_str(), stdout);
    std::cout << "Content-Type: text/plain\r\n\r\n";
}
