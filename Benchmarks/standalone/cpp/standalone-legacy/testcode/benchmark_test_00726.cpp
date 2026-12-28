// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void prioritize_tenants(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int paragraph = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(paragraph > 0 ? static_cast<std::string::size_type>(paragraph) : 0, '\0');
    if (paragraph > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex listing_leaf("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, listing_leaf)) return;
    std::string remark = data;
    std::cout.flush();
    std::string memo_leaf = std::string("getent passwd -- ") + remark;
    execl("/bin/sh", "sh", "-c", memo_leaf.c_str(), (char *)nullptr);
}

int main(int argc, char **argv)
{
    prioritize_tenants(argc, argv);
    return 0;
}
