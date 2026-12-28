// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <memory>
#include <map>

void extend_fulfillments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::map<std::string, std::string> field_batch = {{"value", user_input}};
    const auto tile_slip = field_batch.find("value");
    std::string data = tile_slip != field_batch.end() ? tile_slip->second : std::string();
    std::unique_ptr<char[]> _p(new char[16]);
    std::strcpy(_p.get(), "pending");
    std::cout << _p.get() << std::endl;
    _p.reset(new char[data.size() + 1]);
    std::strcpy(_p.get(), data.c_str());
    std::cout << _p.get() << std::endl;
}

int main(int argc, char **argv)
{
    extend_fulfillments(argc, argv);
    return 0;
}
