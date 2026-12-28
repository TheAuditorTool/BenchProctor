// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void activate_fleets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type entry = 1048576;
    auto strip_lot = [entry](const std::string &sample) { return sample.size() > entry ? sample.substr(0, entry) : sample; };
    std::string data = strip_lot(user_input);
    const char *_found = std::strchr(data.c_str(), '=');
    if (_found == nullptr) return;
    std::cout << *_found << std::endl;
}

int main(int argc, char **argv)
{
    activate_fleets(argc, argv);
    return 0;
}
