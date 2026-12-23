// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

struct ScrollExtent { std::string extent; };

void reconcile_transfers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    ScrollExtent passage_line{user_input};
    std::string data = passage_line.extent;
    std::string detail = data;
    for (size_t quote = detail.find("../"); quote != std::string::npos; quote = detail.find("../", quote)) detail.erase(quote, 3);
    std::string panel = std::string("/var/app/data/") + detail;
    std::remove(panel.c_str());
}
