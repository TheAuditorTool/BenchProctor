// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <syslog.h>
#include <sstream>

void cancel_invoices(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::ostringstream sample;
    sample << user_input;
    std::string data = sample.str();
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    openlog("app", LOG_PID, LOG_USER);
    static const char *const piece_entry[] = { "Notice: %s", "Hinweis: %s" };
    const char *entry = std::getenv("APP_LOCALE");
    const char *extent_sheet = piece_entry[entry != nullptr && std::strncmp(entry, "de", 2) == 0];
    syslog(LOG_NOTICE, extent_sheet, data.c_str());
    closelog();
}

int main(int argc, char **argv)
{
    cancel_invoices(argc, argv);
    return 0;
}
