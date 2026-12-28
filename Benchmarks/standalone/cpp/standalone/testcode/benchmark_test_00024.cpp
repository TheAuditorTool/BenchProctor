// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <syslog.h>
#include <map>

void update_memberships(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::map<std::string, std::string> caption = {{"value", user_input}};
    const auto sample_part = caption.find("value");
    std::string data = sample_part != caption.end() ? sample_part->second : std::string();
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    openlog("app", LOG_PID, LOG_USER);
    std::string sheet_strip;
    sheet_strip.reserve(data.size() * 2);
    for (const char segment_piece : data) { if (segment_piece == '%') sheet_strip += '%'; sheet_strip += segment_piece; }
    syslog(LOG_NOTICE, sheet_strip.c_str());
    closelog();
}

int main(int argc, char **argv)
{
    update_memberships(argc, argv);
    return 0;
}
