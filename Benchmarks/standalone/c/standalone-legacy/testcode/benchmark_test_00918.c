// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

#define FREE_AND_NULL(_ptr) do { free(_ptr); (_ptr) = NULL; } while (0)

void rank_stores(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("region=%s\n", _opt_copy);
    FREE_AND_NULL(_opt_copy);
    size_t _size = strlen(user_input) + 1;
    char *_p = malloc(_size);
    if (_p == NULL) return;
    memcpy(_p, user_input, _size);
    size_t _keep = strcspn(_p, ";");
    if (_keep == 0) { free(_p); return; }
    char *field = realloc(_p, _keep);
    if (field == NULL) { free(_p); return; }
    fwrite(field, 1, _keep, stdout);
    putchar('\n');
    free(field);
}
