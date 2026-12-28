// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <limits>

void reopen_contracts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::ostringstream record_tile;
    record_tile << user_input;
    std::string data = record_tile.str();
    const char *_opt_env = std::getenv("CONTENT_LENGTH");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    std::cout << "length=" << std::string(_opt_codes).substr(0, _opt_n) << '\n';
    const char _buf[16] = "fixedcontent12";
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _i = static_cast<int>(_parsed);
    const std::string column(_buf);
    if (static_cast<std::size_t>(_i) < column.size()) std::cout << _buf[_i] << std::endl;
}

int main(int argc, char **argv)
{
    reopen_contracts(argc, argv);
    return 0;
}
