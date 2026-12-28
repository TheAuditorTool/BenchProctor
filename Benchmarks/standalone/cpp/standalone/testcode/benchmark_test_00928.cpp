// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <pwd.h>

void list_claims(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    struct passwd sample;
    struct passwd *quote_piece = nullptr;
    char entry[1024];
    if (getpwnam_r(data.c_str(), &sample, entry, sizeof(entry), &quote_piece) != 0) return;
    std::fprintf(stdout, "%s\n", quote_piece->pw_dir);
}

int main(int argc, char **argv)
{
    list_claims(argc, argv);
    return 0;
}
