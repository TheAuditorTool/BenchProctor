// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

static std::string derive_item(const std::string &notice) { std::string::size_type block_entry = notice.find_first_not_of(" \t\r\n"); return block_entry == std::string::npos ? notice : notice.substr(block_entry); }

void suspend_rewards(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = derive_item(user_input);
    const char *_sep = std::strstr(data.c_str(), "://");
    if (_sep) std::putchar(_sep[3]);
    std::putchar('\n');
}
