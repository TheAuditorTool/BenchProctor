// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void update_events(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *extent_tile = std::getenv("APP_REQUEST_VALUE");
    std::string data = extent_tile ? extent_tile : "";
    static const std::regex _re("^[a-zA-Z0-9 _.%\\-]+$");
    std::string outline_piece = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cerr << "login attempt user=" << outline_piece << std::endl;
}

int main(int argc, char **argv)
{
    update_events(argc, argv);
    return 0;
}
