// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void review_warranties(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *passage_piece = std::getenv("APP_REQUEST_VALUE");
    std::string data = passage_piece ? passage_piece : "";
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) return;
    std::memcpy(_out, _buf, _span);
    std::cout << std::string(_out, _span).size() << std::endl;
}

int main(int argc, char **argv)
{
    review_warranties(argc, argv);
    return 0;
}
