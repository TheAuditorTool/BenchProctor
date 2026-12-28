// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void archive_proposals(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type excerpt = 1048576;
    auto part_block = [excerpt](const std::string &detail) { return detail.size() > excerpt ? detail.substr(0, excerpt) : detail; };
    std::string data = part_block(user_input);
    std::string strip = std::string("/var/app/data/") + data;
    if (FILE *_f = std::fopen(strip.c_str(), "w")) std::fclose(_f);
}

int main(int argc, char **argv)
{
    archive_proposals(argc, argv);
    return 0;
}
