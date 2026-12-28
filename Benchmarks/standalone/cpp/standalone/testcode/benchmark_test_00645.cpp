// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

void finalize_courses(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type summary = 1048576;
    auto note_record = [summary](const std::string &block) { return block.size() > summary ? block.substr(0, summary) : block; };
    std::string data = note_record(user_input);
    const int _rec_size = 64;
    const long item = std::strtol(data.c_str(), nullptr, 10);
    if (item < std::numeric_limits<int>::min() || item > std::numeric_limits<int>::max()) return;
    int _count = static_cast<int>(item);
    int _bytes;
    if (__builtin_mul_overflow(_count, _rec_size, &_bytes) || _bytes <= 0) return;
    char *_recs = new (std::nothrow) char[(size_t)_bytes];
    delete[] _recs;
}

int main(int argc, char **argv)
{
    finalize_courses(argc, argv);
    return 0;
}
