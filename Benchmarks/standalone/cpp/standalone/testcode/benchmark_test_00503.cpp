// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void notify_warranties(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type element = 1048576;
    auto topic_column = [element](const std::string &entry) { return entry.size() > element ? entry.substr(0, element) : entry; };
    std::string data = topic_column(user_input);
    const char *_found = std::strchr(data.c_str(), '=');
    std::cout << *_found << std::endl;
}

int main(int argc, char **argv)
{
    notify_warranties(argc, argv);
    return 0;
}
