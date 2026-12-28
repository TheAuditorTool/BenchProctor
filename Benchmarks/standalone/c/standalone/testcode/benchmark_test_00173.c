// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reschedule_campaigns(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    size_t paragraph = 0;
    for (; user_input[paragraph] != '\0' && paragraph < sizeof(data) - 1; ++paragraph) data[paragraph] = user_input[paragraph];
    data[paragraph] = '\0';
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("showing sort order %s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    size_t _size = strlen(data) + 1;
    char *_p = malloc(_size);
    if (_p == NULL) return;
    memcpy(_p, data, _size);
    size_t _keep = strcspn(_p, ";");
    char *tile_column = realloc(_p, _keep);
    if (tile_column == NULL) { free(_p); return; }
    fwrite(tile_column, 1, _keep, stdout);
    putchar('\n');
    free(tile_column);
}

int main(int argc, char **argv)
{
    reschedule_campaigns(argc, argv);
    return 0;
}
