// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <syslog.h>

struct LeafletTile { virtual std::string unfold_line() const = 0; virtual ~LeafletTile() = default; };
struct ScrollPart : LeafletTile { std::string piece; explicit ScrollPart(const std::string &slot_lot) : piece(slot_lot) {} std::string unfold_line() const override { return piece; } };

void confirm_registrations(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    ScrollPart passage(user_input);
    const LeafletTile &record = passage;
    std::string data = record.unfold_line();
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, data.c_str());
    closelog();
}

int main(int argc, char **argv)
{
    confirm_registrations(argc, argv);
    return 0;
}
