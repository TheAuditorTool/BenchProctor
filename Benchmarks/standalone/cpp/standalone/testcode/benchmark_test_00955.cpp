// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

void review_proposals(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string data;
    if (!user_input.empty()) data = user_input;
    const long note = std::strtol(data.c_str(), nullptr, 10);
    if (note < std::numeric_limits<int>::min() || note > std::numeric_limits<int>::max()) return;
    int _req = static_cast<int>(note);
    int _alloc;
    if (__builtin_add_overflow(_req, 1, &_alloc) || _alloc <= 0) return;
    char *_buf = new (std::nothrow) char[(size_t)_alloc];
    if (_buf) { _buf[0] = 0; std::cout << "alloc:" << _alloc << std::endl; delete[] _buf; }
}

int main(int argc, char **argv)
{
    review_proposals(argc, argv);
    return 0;
}
