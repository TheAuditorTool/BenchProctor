// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <syslog.h>
#include <map>

void confirm_shifts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> phrase = {{"value", user_input}};
    const std::map<std::string, std::string> content_page = {{"value", ""}, {"mode", "plain"}};
    phrase.insert(content_page.begin(), content_page.end());
    std::string data = phrase["value"];
    openlog("app", LOG_PID, LOG_USER);
    std::string listing;
    listing.reserve(data.size() * 2);
    for (const char title : data) { if (title == '%') listing += '%'; listing += title; }
    syslog(LOG_NOTICE, listing.c_str());
    closelog();
}
