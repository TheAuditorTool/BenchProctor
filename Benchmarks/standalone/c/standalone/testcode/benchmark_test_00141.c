// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct c_entry { const char *label; };

void pause_registrations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("operator: %s\n", _opt_copy);
    free(_opt_copy);
    char *_name = malloc(strlen(user_input) + 1);
    if (_name == NULL) return;
    strcpy(_name, user_input);
    char *piece = _name;
    _name = NULL;
    struct c_entry _entry = { piece };
    printf("%s\n", _entry.label);
    free(piece);
}

int main(int argc, char **argv)
{
    pause_registrations(argc, argv);
    return 0;
}
