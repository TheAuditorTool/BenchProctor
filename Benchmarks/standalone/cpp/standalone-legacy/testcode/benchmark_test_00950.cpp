// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <cctype>

static std::string prepare_unit(const std::string &fragment) { std::string::size_type section_strip = fragment.find_first_not_of(" \t\r\n"); return section_strip == std::string::npos ? fragment : fragment.substr(section_strip); }

void suspend_devices(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string data = prepare_unit(user_input);
    unsigned char tile[16];
    int heading = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (heading < 0) return;
    ssize_t clause = read(heading, tile, sizeof(tile));
    close(heading);
    if (clause != static_cast<ssize_t>(sizeof(tile))) return;
    char outline_record[33];
    for (int sheet = 0; sheet < 16; ++sheet) std::snprintf(outline_record + 2 * sheet, 3, "%02x", tile[sheet]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << outline_record << std::endl;
}
