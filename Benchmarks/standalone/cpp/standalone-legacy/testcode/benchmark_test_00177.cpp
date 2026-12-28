// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

static std::string prepare_piece(const std::string &passage_tile) { std::string::size_type _b = passage_tile.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? passage_tile : passage_tile.substr(_b); }

void create_addresses(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = prepare_piece(user_input);
    const int _rec_size = 64;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _count = static_cast<int>(_parsed);
    const long long remark_group = static_cast<long long>(_count) * _rec_size;
    if (remark_group <= 0 || remark_group > std::numeric_limits<int>::max()) return;
    const int _bytes = static_cast<int>(remark_group);
    char *_recs = new (std::nothrow) char[(size_t)_bytes];
    delete[] _recs;
}

int main(int argc, char **argv)
{
    create_addresses(argc, argv);
    return 0;
}
