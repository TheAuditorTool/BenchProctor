// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>

void list_orders(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    char detail[4096];
    char card_stack[1024];
    snprintf(card_stack, sizeof(card_stack), "/var/app/data/%s", _opt);
    if (realpath(card_stack, detail) != NULL && strncmp(detail, "/var/app/data/", 14) == 0) printf("locale: %s\n", detail);
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    char passage[512];
    snprintf(passage, sizeof(passage), "/var/app/data/%s", data);
    int _fd = open(passage, O_RDONLY);
    if (_fd >= 0) close(_fd);
}
