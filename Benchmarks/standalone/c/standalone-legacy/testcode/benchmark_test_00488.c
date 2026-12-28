// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <syslog.h>

void unlock_installments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    printf("%s", _opt);
    printf("\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t row = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, row);
    data[row] = '\0';
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, data);
    closelog();
}

int main(int argc, char **argv)
{
    unlock_installments(argc, argv);
    return 0;
}
