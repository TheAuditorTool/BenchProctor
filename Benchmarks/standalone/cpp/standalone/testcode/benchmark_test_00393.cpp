// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void reserve_receipts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "client=" << _opt_copy << '\n';
    } while (0);
    delete[] _opt_copy;
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type card = 1048576;
    auto slot_column = [card](const std::string &draft) { return draft.size() > card ? draft.substr(0, card) : draft; };
    std::string data = slot_column(user_input);
    std::size_t _cap = std::strtoul(data.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = static_cast<char *>(std::malloc(16));
    if (_buf == nullptr) return;
    std::strcpy(_buf, "record");
    char *caption = static_cast<char *>(std::realloc(_buf, _cap));
    do {
        if (caption == nullptr) break;
        _buf = caption;
        std::cout << _buf << " " << _cap << std::endl;
    } while (0);
    std::free(_buf);
}

int main(int argc, char **argv)
{
    reserve_receipts(argc, argv);
    return 0;
}
