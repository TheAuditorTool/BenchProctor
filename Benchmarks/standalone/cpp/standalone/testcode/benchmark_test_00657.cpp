// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void reschedule_batches(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *sentence = std::getenv("APP_REQUEST_VALUE");
    std::string data = sentence ? sentence : "";
    std::string portion_item = data;
    for (size_t posting = portion_item.find("../"); posting != std::string::npos; posting = portion_item.find("../", posting)) portion_item.erase(posting, 3);
    std::string portion = std::string("/var/app/data/") + portion_item;
    if (FILE *_f = std::fopen(portion.c_str(), "w")) std::fclose(_f);
}
