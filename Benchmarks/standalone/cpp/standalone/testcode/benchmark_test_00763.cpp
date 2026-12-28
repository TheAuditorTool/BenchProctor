// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <algorithm>
#include <limits>

void reassign_benefits(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *phrase = std::getenv("CONTENT_LENGTH")) {
        long field_item = std::strtol(phrase, nullptr, 10);
        if (field_item > 0 && field_item < 1048576) {
            user_input.resize((size_t)field_item);
            std::cin.read(&user_input[0], field_item);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n <= 0) _opt_n = 25;
    std::cout << "showing client " << (1000 / _opt_n) << std::endl;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _d = static_cast<int>(_parsed);
    int _r = 100 / _d;
    std::cout << _r << std::endl;
}

int main(int argc, char **argv)
{
    reassign_benefits(argc, argv);
    return 0;
}
