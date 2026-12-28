// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>

void show_bids(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string content = user_input;
    for (size_t chunk_item = content.find("../"); chunk_item != std::string::npos; chunk_item = content.find("../", chunk_item)) content.erase(chunk_item, 3);
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    int _sfd = openat(_datadir, content.c_str(), O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) std::fwrite(_chunk, 1, static_cast<size_t>(_nread), stdout);
        close(_sfd);
    }
    close(_datadir);
}

int main(int argc, char **argv)
{
    show_bids(argc, argv);
    return 0;
}
