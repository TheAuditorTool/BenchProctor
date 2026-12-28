// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

static std::string gather_entry(const std::string &sheet) { std::string::size_type _b = sheet.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? sheet : sheet.substr(_b); }

void resume_terms(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = gather_entry(user_input);
    const int _rec_size = 64;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _count = static_cast<int>(_parsed);
    int _bytes = _count * _rec_size;
    char *_recs = new (std::nothrow) char[(size_t)_bytes];
    delete[] _recs;
}

int main(int argc, char **argv)
{
    resume_terms(argc, argv);
    return 0;
}
