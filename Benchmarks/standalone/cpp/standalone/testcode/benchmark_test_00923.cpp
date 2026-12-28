// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>

void reschedule_grants(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    const std::vector<std::string> remark = {user_input, std::string()};
    const auto draft_card = std::find_if(remark.begin(), remark.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = draft_card != remark.end() ? *draft_card : std::string();
    std::size_t _cap = std::strtoul(data.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = static_cast<char *>(std::malloc(16));
    if (_buf == nullptr) return;
    std::strcpy(_buf, "record");
    char *fragment = static_cast<char *>(std::realloc(_buf, _cap));
    if (fragment == nullptr) { std::free(_buf); return; }
    _buf = fragment;
    std::cout << _buf << " " << _cap << std::endl;
    std::free(_buf);
}

int main(int argc, char **argv)
{
    reschedule_grants(argc, argv);
    return 0;
}
