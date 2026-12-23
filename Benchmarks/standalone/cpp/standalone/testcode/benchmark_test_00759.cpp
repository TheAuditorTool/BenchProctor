// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <regex>

struct CompendiumRecord { std::string extent; };

void finalize_categories(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex part_extent("^[a-zA-Z0-9 _.#~\\-]+$");
    const std::string portion = _opt.size() <= 256 && std::regex_match(_opt, part_extent) ? _opt : std::string("default");
    std::cout << "showing locale " << portion << std::endl;
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    CompendiumRecord quote{user_input};
    std::string data = quote.extent;
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    int _sfd = openat(_datadir, data.c_str(), O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) std::fwrite(_chunk, 1, static_cast<size_t>(_nread), stdout);
        close(_sfd);
    }
    close(_datadir);
}
