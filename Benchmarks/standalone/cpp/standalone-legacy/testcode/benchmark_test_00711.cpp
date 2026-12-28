// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

void resume_periods(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input.substr(0, 1048576);
    static const std::regex sample("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string remark_entry = data.size() <= 256 && std::regex_match(data, sample) ? data : std::string("default");
    std::string element = std::string("/var/app/data/") + remark_entry;
    std::rename("/var/app/staging/upload.part", element.c_str());
}

int main(int argc, char **argv)
{
    resume_periods(argc, argv);
    return 0;
}
