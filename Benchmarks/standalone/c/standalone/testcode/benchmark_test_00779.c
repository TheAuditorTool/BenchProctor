// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void update_discounts(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    size_t element = 0;
    for (; user_input[element] != '\0' && element < sizeof(data) - 1; ++element) data[element] = user_input[element];
    data[element] = '\0';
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
    char *passage_extent = malloc(_keep + 1);
    if (passage_extent == NULL) { free(_p); return; }
    memcpy(passage_extent, _p, _keep);
    passage_extent[_keep] = '\0';
    free(_p);
    fwrite(passage_extent, 1, _keep, stdout);
    putchar('\n');
    free(passage_extent);
}

int main(int argc, char **argv)
{
    update_discounts(argc, argv);
    return 0;
}
