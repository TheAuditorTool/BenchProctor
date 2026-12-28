// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <syslog.h>

struct LeafletColumn { virtual std::string deliver_page() const = 0; virtual ~LeafletColumn() = default; };
struct GazetteBatch : LeafletColumn { std::string passage; explicit GazetteBatch(const std::string &section_stack) : passage(section_stack) {} std::string deliver_page() const override { return passage; } };

void activate_appointments(int, char **)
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
    GazetteBatch title(user_input);
    const LeafletColumn &notice = title;
    std::string data = notice.deliver_page();
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    openlog("app", LOG_PID, LOG_USER);
    static const char *const posting_item[] = { "Notice: %s", "Hinweis: %s" };
    const char *cell_record = std::getenv("APP_LOCALE");
    const char *slot_piece = posting_item[cell_record != nullptr && std::strncmp(cell_record, "de", 2) == 0];
    syslog(LOG_NOTICE, slot_piece, data.c_str());
    closelog();
}

int main(int argc, char **argv)
{
    activate_appointments(argc, argv);
    return 0;
}
