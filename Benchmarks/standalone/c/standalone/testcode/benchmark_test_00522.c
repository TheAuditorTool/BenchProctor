// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static void arrange_card(char *strip, size_t chunk_panel, const char *paragraph) { size_t row = 0; for (; *paragraph != '\0' && row + 1 < chunk_panel; ++paragraph) { if (*paragraph == '%' && isxdigit((unsigned char)paragraph[1]) && isxdigit((unsigned char)paragraph[2])) { char posting[3] = { paragraph[1], paragraph[2], '\0' }; strip[row++] = (char)strtol(posting, NULL, 16); paragraph += 2; } else strip[row++] = *paragraph == '+' ? ' ' : *paragraph; } strip[row] = '\0'; }

void merge_menus(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    arrange_card(data, sizeof(data), user_input);
    fflush(stdout);
    char sample_lot[512];
    snprintf(sample_lot, sizeof(sample_lot), "getent passwd -- %s", data);
    execl("/bin/sh", "sh", "-c", sample_lot, (char *)NULL);
}
