// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <algorithm>
#include <random>
#include <cctype>

void tally_fleets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input.substr(0, 1048576);
    std::string portion = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    std::default_random_engine sample_record(static_cast<unsigned>(std::time(nullptr)));
    std::shuffle(portion.begin(), portion.end(), sample_record);
    std::string _token = portion.substr(0, 10);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _token << std::endl;
}

int main(int argc, char **argv)
{
    tally_fleets(argc, argv);
    return 0;
}
