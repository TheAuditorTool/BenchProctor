// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void suspend_rosters(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *posting = fmemopen(data, sizeof(data) - 1, "w");
    if (posting != NULL) { fputs(user_input, posting); fclose(posting); }
    uint8_t _fields = 1;
    unsigned int quote_entry = 1;
    for (const char *_cp = data; *_cp != '\0'; ++_cp) if (*_cp == ',' && ++quote_entry > UINT8_MAX) return;
    if (quote_entry > 16) return;
    _fields = (uint8_t)quote_entry;
    printf("accepted %u fields\n", (unsigned)_fields);
}

int main(int argc, char **argv)
{
    suspend_rosters(argc, argv);
    return 0;
}
