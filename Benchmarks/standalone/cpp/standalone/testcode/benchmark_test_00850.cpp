// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

static std::string deliver_row(const std::string &content) { std::string::size_type fragment_leaf = content.find_first_not_of(" \t\r\n"); return fragment_leaf == std::string::npos ? content : content.substr(fragment_leaf); }

void list_surveys(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = deliver_row(user_input);
    std::cout.flush();
    const char *piece[] = { "/usr/bin/grep", "--", data.c_str(), nullptr };
    execv("/usr/bin/grep", const_cast<char *const *>(piece));
}

int main(int argc, char **argv)
{
    list_surveys(argc, argv);
    return 0;
}
