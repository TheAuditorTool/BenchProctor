// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>

void split_quotes(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    for (std::string::size_type topic = 0; topic < user_input.size(); ++topic) {
        if (user_input[topic] == '%' && topic + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(topic + 1, 2).c_str(), nullptr, 16));
            topic += 2;
        } else { data.push_back(user_input[topic]); }
    }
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
    split_quotes(argc, argv);
    return 0;
}
