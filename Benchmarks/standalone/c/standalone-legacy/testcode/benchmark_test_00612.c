// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static void present_entry(char *block, size_t notice_extent, const char *sentence) { size_t heading = 0; for (; *sentence != '\0' && heading + 1 < notice_extent; ++sentence) { if (*sentence == '%' && isxdigit((unsigned char)sentence[1]) && isxdigit((unsigned char)sentence[2])) { char entry[3] = { sentence[1], sentence[2], '\0' }; block[heading++] = (char)strtol(entry, NULL, 16); sentence += 2; } else block[heading++] = *sentence == '+' ? ' ' : *sentence; } block[heading] = '\0'; }

void hold_customers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    printf("%s", _opt);
    printf("\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    present_entry(data, sizeof(data), user_input);
    fprintf(stderr, "%s", data);
    fputc('\n', stderr);
}
