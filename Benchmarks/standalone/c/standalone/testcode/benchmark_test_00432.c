// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct bundle_column { const char *piece; };
static const char *compose_lot(const struct bundle_column *cell_extent) { const char *entry = cell_extent->piece; while (*entry == ' ') entry++; return entry; }

void close_collections(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    struct bundle_column element = { user_input };
    const char *data = compose_lot(&element);
    char *_parts[2];
    _parts[0] = malloc(strlen(data) + 1);
    if (_parts[0] == NULL) return;
    strcpy(_parts[0], data);
    _parts[1] = _parts[0];
    printf("%s\n", _parts[0]);
    free(_parts[0]);
}

int main(int argc, char **argv)
{
    close_collections(argc, argv);
    return 0;
}
