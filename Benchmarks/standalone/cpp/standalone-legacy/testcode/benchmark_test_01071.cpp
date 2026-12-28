// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void tally_stores(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type paragraph = 1048576;
    auto text_line = [paragraph](const std::string &element) { return element.size() > paragraph ? element.substr(0, paragraph) : element; };
    std::string data = text_line(user_input);
    static const std::regex _re("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string field = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cout.flush();
    std::string slot = std::string("getent passwd -- ") + field;
    execl("/bin/sh", "sh", "-c", slot.c_str(), (char *)nullptr);
}

int main(int argc, char **argv)
{
    tally_stores(argc, argv);
    return 0;
}
