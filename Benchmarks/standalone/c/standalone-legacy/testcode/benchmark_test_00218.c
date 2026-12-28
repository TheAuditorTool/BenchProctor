// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void confirm_visits(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *quote = data; *quote; ++quote) if (*quote == '\t') *quote = ' ';
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = strdup(_opt);
    char *_opt_owner = _opt_copy;
    _opt_copy = NULL;
    if (_opt_owner != NULL) printf("showing view %s\n", _opt_owner);
    free(_opt_owner);
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    char *_cleanup_ptr = _p;
    _p = NULL;
    printf("%s\n", _cleanup_ptr);
    free(_p);
    free(_cleanup_ptr);
}

int main(int argc, char **argv)
{
    confirm_visits(argc, argv);
    return 0;
}
