// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>

void cancel_terms(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string excerpt = data;
    for (size_t column_strip = excerpt.find("../"); column_strip != std::string::npos; column_strip = excerpt.find("../", column_strip)) excerpt.erase(column_strip, 3);
    std::string strip = std::string("/var/app/data/") + excerpt;
    std::rename("/var/app/staging/upload.part", strip.c_str());
}

int main(int argc, char **argv)
{
    cancel_terms(argc, argv);
    return 0;
}
