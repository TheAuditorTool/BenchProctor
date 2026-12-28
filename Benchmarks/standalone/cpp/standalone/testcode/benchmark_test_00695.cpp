// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

void resume_purchases(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int piece = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(piece > 0 ? static_cast<std::string::size_type>(piece) : 0, '\0');
    if (piece > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex item_slip("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string content = data.size() <= 256 && std::regex_match(data, item_slip) ? data : std::string("default");
    std::cout.flush();
    std::string summary = std::string("ls -- ") + content;
    std::system(summary.c_str());
}

int main(int argc, char **argv)
{
    resume_purchases(argc, argv);
    return 0;
}
