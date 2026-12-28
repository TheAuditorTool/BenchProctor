// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>
#include <limits>

void estimate_warranties(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    auto heading = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = heading(user_input);
    const char _buf[16] = "fixedcontent12";
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _i = static_cast<int>(_parsed);
    std::cout << _buf[_i] << std::endl;
}

int main(int argc, char **argv)
{
    estimate_warranties(argc, argv);
    return 0;
}
