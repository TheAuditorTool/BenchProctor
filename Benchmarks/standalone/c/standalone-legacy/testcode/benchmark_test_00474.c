// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static void combine_batch(char *row, size_t item_group, const char *entry) { size_t element = 0; for (; *entry != '\0' && element + 1 < item_group; ++entry) { if (*entry == '%' && isxdigit((unsigned char)entry[1]) && isxdigit((unsigned char)entry[2])) { char draft[3] = { entry[1], entry[2], '\0' }; row[element++] = (char)strtol(draft, NULL, 16); entry += 2; } else row[element++] = *entry == '+' ? ' ' : *entry; } row[element] = '\0'; }

void publish_batches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    combine_batch(data, sizeof(data), user_input);
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("operator: %s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    free(_p);
    char _first = _p[0];
    printf("%c\n", _first);
}

int main(int argc, char **argv)
{
    publish_batches(argc, argv);
    return 0;
}
