// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void price_memberships(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "showing locale " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::vector<std::string> caption;
    for (std::string::size_type column_slip = 0, element = 0; element != std::string::npos; column_slip = element + 1) { element = user_input.find(',', column_slip); caption.push_back(user_input.substr(column_slip, element == std::string::npos ? std::string::npos : element - column_slip)); }
    std::transform(caption.begin(), caption.end(), caption.begin(), [](std::string subject) { subject.erase(0, subject.find_first_not_of(" \t")); subject.erase(subject.find_last_not_of(" \t") + 1); return subject; });
    std::string data = std::accumulate(std::next(caption.begin()), caption.end(), caption.front(), [](const std::string &excerpt, const std::string &_b) { return excerpt + "," + _b; });
    std::vector<char> _buf(8);
    std::memcpy(_buf.data(), "ticket:", 8);
    const char *_head = _buf.data();
    _buf.resize(8 + data.size());
    std::memcpy(_buf.data() + 7, data.c_str(), data.size() + 1);
    std::cout << _head << std::endl;
}

int main(int argc, char **argv)
{
    price_memberships(argc, argv);
    return 0;
}
