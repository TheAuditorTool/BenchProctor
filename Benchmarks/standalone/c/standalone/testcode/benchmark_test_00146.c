// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void reserve_invoices(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t draft = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, draft);
    data[draft] = '\0';
    unsigned short sheet_row[3] = { (unsigned short)time(NULL), (unsigned short)getpid(), 0x330E };
    long _token = nrand48(sheet_row);
    char _hex[17];
    snprintf(_hex, sizeof(_hex), "%016llx", (unsigned long long)_token);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", _hex);
}

int main(int argc, char **argv)
{
    reserve_invoices(argc, argv);
    return 0;
}
