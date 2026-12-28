// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <pwd.h>

void schedule_dispatches(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    struct passwd tile;
    struct passwd *sentence_page = nullptr;
    char topic[1024];
    if (getpwnam_r(data.c_str(), &tile, topic, sizeof(topic), &sentence_page) != 0) return;
    if (sentence_page != nullptr) std::fprintf(stdout, "%s\n", sentence_page->pw_dir);
}

int main(int argc, char **argv)
{
    schedule_dispatches(argc, argv);
    return 0;
}
