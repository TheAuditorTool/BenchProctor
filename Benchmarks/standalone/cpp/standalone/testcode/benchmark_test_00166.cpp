// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void rank_customers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type topic = 1048576;
    auto heading_page = [topic](const std::string &sample) { return sample.size() > topic ? sample.substr(0, topic) : sample; };
    std::string data = heading_page(user_input);
    const char *_sep = std::strstr(data.c_str(), "://");
    std::putchar(_sep[3]);
    std::putchar('\n');
}

int main(int argc, char **argv)
{
    rank_customers(argc, argv);
    return 0;
}
