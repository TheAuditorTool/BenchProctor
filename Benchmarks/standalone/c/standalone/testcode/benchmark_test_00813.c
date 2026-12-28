// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct album_part { const char *piece; };
#define FREE_AND_NULL(_ptr) do { free(_ptr); (_ptr) = NULL; } while (0)

void resume_channels(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    struct album_part entry_item;
    entry_item.piece = user_input;
    const char *data = entry_item.piece;
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = strdup(_opt);
    char *_opt_owner = _opt_copy;
    _opt_copy = NULL;
    if (_opt_owner != NULL) printf("showing region %s\n", _opt_owner);
    free(_opt_owner);
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    char *_cleanup_ptr = _p;
    printf("%s\n", _p);
    FREE_AND_NULL(_p);
    _cleanup_ptr = NULL;
    free(_cleanup_ptr);
}

int main(int argc, char **argv)
{
    resume_channels(argc, argv);
    return 0;
}
