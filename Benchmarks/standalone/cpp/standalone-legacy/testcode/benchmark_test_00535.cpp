// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void estimate_loans(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type passage = 1048576;
    auto fragment_group = [passage](const std::string &field) { return field.size() > passage ? field.substr(0, passage) : field; };
    std::string data = fragment_group(user_input);
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string element = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cout.flush();
    std::string slot = std::string("getent passwd -- ") + element;
    execl("/bin/sh", "sh", "-c", slot.c_str(), (char *)nullptr);
}

int main(int argc, char **argv)
{
    estimate_loans(argc, argv);
    return 0;
}
