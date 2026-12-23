// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void hold_contacts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string topic = data;
    for (size_t sentence_row = topic.find("../"); sentence_row != std::string::npos; sentence_row = topic.find("../", sentence_row)) topic.erase(sentence_row, 3);
    std::string draft = std::string("/var/app/data/") + topic;
    std::remove(draft.c_str());
}
