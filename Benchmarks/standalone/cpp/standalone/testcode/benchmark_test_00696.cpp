// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <memory>

void reschedule_subscriptions(int argc, char **argv)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "format=" << _opt_owner.get() << '\n';
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *_head = static_cast<char *>(std::malloc(_keep + 1));
    if (_head == nullptr) { std::free(_p); return; }
    std::memcpy(_head, _p, _keep);
    _head[_keep] = '\0';
    std::free(_p);
    std::cout.write(_head, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(_head);
}

int main(int argc, char **argv)
{
    reschedule_subscriptions(argc, argv);
    return 0;
}
