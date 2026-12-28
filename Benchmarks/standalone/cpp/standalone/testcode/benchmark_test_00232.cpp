// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <limits>

void lock_departments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const int _rec_size = 64;
    const long section = std::strtol(data.c_str(), nullptr, 10);
    if (section < std::numeric_limits<int>::min() || section > std::numeric_limits<int>::max()) return;
    int _count = static_cast<int>(section);
    const long long memo_extent = static_cast<long long>(_count) * _rec_size;
    if (memo_extent <= 0 || memo_extent > std::numeric_limits<int>::max()) return;
    const int _bytes = static_cast<int>(memo_extent);
    char *_recs = new (std::nothrow) char[(size_t)_bytes];
    delete[] _recs;
}

int main(int argc, char **argv)
{
    lock_departments(argc, argv);
    return 0;
}
