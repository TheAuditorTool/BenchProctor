// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void summarize_enrollments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const size_t _rec_size = 64;
    long _count = std::strtol(user_input.c_str(), nullptr, 10);
    if (_count <= 0 || _count > 65536) return;
    size_t _bytes = (size_t)_count * _rec_size;
    char *_recs = new (std::nothrow) char[_bytes];
    delete[] _recs;
}

int main(int argc, char **argv)
{
    summarize_enrollments(argc, argv);
    return 0;
}
