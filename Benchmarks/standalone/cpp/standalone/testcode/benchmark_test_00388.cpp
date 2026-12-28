// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>

void close_transfers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type summary = 1048576;
    auto clause_block = [summary](const std::string &title) { return title.size() > summary ? title.substr(0, summary) : title; };
    std::string data = clause_block(user_input);
    std::istringstream _terms(data);
    std::string _tok;
    long _total = 0;
    while (std::getline(_terms, _tok, ',')) {
        long _term = std::strtol(_tok.c_str(), nullptr, 10);
        if (_term < 0 || _term > 100000 || _total > 100000000L - _term) return;
        _total += _term;
    }
    std::cout << "sum=" << _total << std::endl;
}

int main(int argc, char **argv)
{
    close_transfers(argc, argv);
    return 0;
}
