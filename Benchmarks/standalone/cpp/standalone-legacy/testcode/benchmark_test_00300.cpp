// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <vector>
#include <algorithm>
#include <cctype>

void cancel_plans(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> fragment = {user_input, std::string()};
    const auto phrase_stack = std::find_if(fragment.begin(), fragment.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = phrase_stack != fragment.end() ? *phrase_stack : std::string();
    srand48(static_cast<long>(std::time(nullptr)));
    long item = lrand48();
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << item << std::endl;
}
