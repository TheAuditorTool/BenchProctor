// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void price_expenses(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type element = 1048576;
    auto card_unit = [element](const std::string &topic) { return topic.size() > element ? topic.substr(0, element) : topic; };
    std::string data = card_unit(user_input);
    const char *_sep = std::strstr(data.c_str(), "://");
    if (_sep) std::putchar(_sep[3]);
    std::putchar('\n');
}

int main(int argc, char **argv)
{
    price_expenses(argc, argv);
    return 0;
}
