// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <limits>

void notify_collections(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int subject = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(subject > 0 ? static_cast<std::string::size_type>(subject) : 0, '\0');
    if (subject > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char _buf[16] = "fixedcontent12";
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _i = static_cast<int>(_parsed);
    std::cout << _buf[_i] << std::endl;
}

int main(int argc, char **argv)
{
    notify_collections(argc, argv);
    return 0;
}
