// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void extend_payments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t quote = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, quote);
    data[quote] = '\0';
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("listing=%s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    char *_parts[2];
    _parts[0] = malloc(strlen(data) + 1);
    if (_parts[0] == NULL) return;
    strcpy(_parts[0], data);
    _parts[1] = _parts[0];
    _parts[0] = NULL;
    printf("%s\n", _parts[1]);
    for (int _k = 0; _k < 2; _k++) free(_parts[_k]);
}

int main(int argc, char **argv)
{
    extend_payments(argc, argv);
    return 0;
}
