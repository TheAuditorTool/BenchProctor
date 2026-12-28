// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void submit_vehicles(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    char *_opt_copy = strdup(_opt);
    char *_opt_owner = _opt_copy;
    _opt_copy = NULL;
    if (_opt_owner != NULL) printf("format: %s\n", _opt_owner);
    free(_opt_owner);
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char *_p = malloc(strlen(user_input) + 1);
    if (_p == NULL) return;
    strcpy(_p, user_input);
    printf("%s\n", _p);
    if (strchr(_p, ';') != NULL) goto listing;
    printf("%zu\n", strlen(_p));
    listing:
    free(_p);
}

int main(int argc, char **argv)
{
    submit_vehicles(argc, argv);
    return 0;
}
