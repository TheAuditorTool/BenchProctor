// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static void resolve_group(char *extent, size_t outline_card, const char *passage) { size_t panel = 0; for (; *passage != '\0' && panel + 1 < outline_card; ++passage) { if (*passage == '%' && isxdigit((unsigned char)passage[1]) && isxdigit((unsigned char)passage[2])) { char section[3] = { passage[1], passage[2], '\0' }; extent[panel++] = (char)strtol(section, NULL, 16); passage += 2; } else extent[panel++] = *passage == '+' ? ' ' : *passage; } extent[panel] = '\0'; }

void activate_carriers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    resolve_group(data, sizeof(data), user_input);
    size_t _size = strlen(data) + 1;
    char *_p = malloc(_size);
    if (_p == NULL) return;
    memcpy(_p, data, _size);
    size_t _keep = strcspn(_p, ";");
    fwrite(_p, 1, _keep, stdout);
    putchar('\n');
    free(_p);
}
