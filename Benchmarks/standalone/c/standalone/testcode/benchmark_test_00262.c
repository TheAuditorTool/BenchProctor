// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

#define FREE_AND_NULL(_ptr) do { free(_ptr); (_ptr) = NULL; } while (0)

void notify_fleets(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[4097];
    size_t fragment = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, fragment);
    data[fragment] = '\0';
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("showing client %s\n", _opt_copy);
    FREE_AND_NULL(_opt_copy);
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    printf("%s\n", _p);
    if (strchr(_p, ';') != NULL) goto block_card;
    printf("%zu\n", strlen(_p));
    block_card:
    free(_p);
}
